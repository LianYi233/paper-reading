#!/usr/bin/env python3
"""Validate the bilingual atlas and reproduce its Markdown and CSV exports."""

import argparse
import csv
import io
import json
import re
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
QUESTION_ORDER = ('q1', 'q2')
COLUMNS = (
    'id', 'year', 'venue', 'type', 'scope', 'title', 'zh', 'authors', 'url',
    'topics', 'summaryZh', 'summaryEn', 'boundaryZh', 'boundaryEn',
    'boundaryKind', 'checked', 'questions', 'evidenceUrl', 'added',
)
SCOPES = {
    'aerial': '空中操作 / Aerial manipulation',
    'adjacent': '相关领域 / Adjacent work',
    'transfer': '可迁移方法 / Transfer method',
}
PUBLICATIONS = {
    'journal': '期刊 / Journal', 'conference': '会议 / Conference',
    'preprint': '预印本 / Preprint', 'perspective': '观点 / Perspective',
}
BOUNDARIES = {
    'author-reported': '作者报告的边界 / Author-reported boundary',
    'editorial': '编者界定的适用范围 / Editorial reading boundary',
    'editorial scope / reading question': '编者界定的适用范围 / Editorial reading boundary',
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def require_text(record, fields, context):
    for field in fields.split():
        value = record.get(field)
        require(isinstance(value, str) and value.strip(), f'{context}: missing text for {field}')


def by_id(records, name):
    require(isinstance(records, list) and records, f'{name}: expected a nonempty list')
    result = {}
    for record in records:
        key = record['id']
        require(isinstance(key, str) and re.fullmatch(r'[A-Za-z0-9_-]+', key),
                f'{name}: invalid link anchor {key!r}')
        require(key not in result, f'{name}: duplicate ID {key}')
        result[key] = record
    return result


def check_refs(record, field, targets, context):
    refs = record.get(field)
    require(isinstance(refs, list) and refs, f'{context}: {field} must be a nonempty list')
    for ref in refs:
        require(isinstance(ref, str) and ref in targets, f'{context}: unknown {field} reference {ref!r}')
    require(len(refs) == len(set(refs)), f'{context}: duplicate reference in {field}')


def source_key(url, context):
    require(isinstance(url, str), f'{context}: invalid source URL {url!r}')
    parsed = urlsplit(url)
    require(parsed.scheme == 'https' and parsed.hostname and not any(c.isspace() for c in url),
            f'{context}: invalid HTTPS source URL {url!r}')
    if parsed.hostname in {'doi.org', 'dx.doi.org'}:
        return 'doi.org' + parsed.path.rstrip('/').lower()
    return parsed._replace(netloc=parsed.netloc.lower(), fragment='').geturl().rstrip('/')


def validate(data):
    require_text(data, 'titleZh titleEn updated', 'atlas')
    require_text(data['methodology'], 'zh en', 'methodology')
    groups, topics, questions, papers = (
        by_id(data[name], name) for name in ('groups', 'topics', 'questions', 'papers')
    )
    core = data['centralQuestion']
    require_text(core, 'id zh en descZh descEn testZh testEn scopeZh scopeEn', 'overarching question')
    check_refs(core, 'papers', papers, 'overarching question')
    require(core['id'] == 'core' and core['id'] not in questions and core['id'] not in topics,
            'Use a unique root node for the overarching question')
    require(tuple(questions) == QUESTION_ORDER, 'Expected two complementary questions, q1 and q2')
    require(len(groups) == len(questions), 'Each question needs its own stage')
    for group in groups.values():
        require_text(group, 'zh en', group['id'])
    for key, topic in topics.items():
        require_text(topic, 'zh en descZh descEn metricZh metricEn', key)
        require(topic['group'] in groups, f'{key}: unknown stage {topic["group"]}')

    sources = {}
    titles = {}
    covered_topics = set()
    for key, paper in papers.items():
        require_text(paper, 'venue title zh authors summaryZh summaryEn boundaryZh boundaryEn checked', key)
        require(isinstance(paper['year'], int) and not isinstance(paper['year'], bool),
                f'{key}: publication year must be an integer')
        require(paper['type'] in PUBLICATIONS, f'{key}: unknown publication type {paper["type"]}')
        require(paper['scope'] in SCOPES, f'{key}: unknown evidence scope {paper["scope"]}')
        require(paper['boundaryKind'] in BOUNDARIES, f'{key}: unknown boundary kind {paper["boundaryKind"]}')
        url_key = source_key(paper['url'], key)
        require(url_key not in sources, f'{key}: same source URL as {sources.get(url_key)}')
        sources[url_key] = key
        title_key = ' '.join(paper['title'].casefold().split())
        require(title_key not in titles, f'{key}: same paper title as {titles.get(title_key)}')
        titles[title_key] = key
        if paper.get('evidenceUrl'):
            source_key(paper['evidenceUrl'], key)
        check_refs(paper, 'topics', topics, key)
        covered_topics.update(paper['topics'])
    require(covered_topics == set(topics), f'Topics without papers: {sorted(set(topics) - covered_topics)}')

    group_order = []
    question_topics = set()
    for key, question in questions.items():
        require_text(question, 'zh en titleZh titleEn outputZh outputEn descZh descEn scopeZh scopeEn testZh testEn', key)
        require(question['status'] == 'hypothesis', f'{key}: question must be marked as a hypothesis')
        require(question['group'] in groups, f'{key}: unknown stage {question["group"]}')
        group_order.append(question['group'])
        check_refs(question, 'topics', topics, key)
        require(all(topics[topic]['group'] == question['group'] for topic in question['topics']),
                f'{key}: each topic branch must belong to its parent question')
        question_topics.update(question['topics'])
        check_refs(question, 'papers', papers, key)
        blocks = question['evidenceBlocks']
        require(isinstance(blocks, list) and blocks, f'{key}: missing evidence blocks')
        for i, block in enumerate(blocks, 1):
            context = f'{key} evidence block {i}'
            require_text(block, 'zh en', context)
            check_refs(block, 'papers', question['papers'], context)
    require(group_order == list(groups), 'Question order must match the two distinct research branches')
    require(question_topics == set(topics), f'Topics without questions: {sorted(set(topics) - question_topics)}')

    edge_pairs = set()
    for edge in data['edges']:
        a, b = edge['a'], edge['b']
        require(a in topics and b in topics and a != b, f'Invalid thematic link {a} → {b}')
        require((a, b) not in edge_pairs, f'Duplicate thematic link {a} → {b}')
        require_text(edge, 'zh en', f'{a} → {b}')
        edge_pairs.add((a, b))
    links = [(link['a'], link['b']) for link in data['handoffs']]
    require(len(links) == 2 and set(links) == {('q1', 'q2'), ('q2', 'q1')}, 'Expected an information link in each direction')
    for link in data['handoffs']:
        require_text(link, 'zh en', f'{link["a"]} → {link["b"]}')
    return groups, topics, questions, papers


def label(text):
    """Escape link text so technical titles with brackets remain clickable."""
    return text.replace('\\', '\\\\').replace('[', '\\[').replace(']', '\\]')


def link(text, url):
    target = f'<{url}>' if any(character in url for character in '() ') else url
    return f'[{label(text)}]({target})'


def anchor(kind, key):
    return f'<a id="{kind}-{key}"></a>'


def table_text(text):
    return text.replace('|', r'\|').replace('\n', ' ')


def stage_link(question, path='questions.md'):
    return link(question['id'].upper(), f'{path}#question-{question["id"]}')


def question_membership(questions, topics, papers):
    """Keep topic-derived stages separate from questions explicitly citing a paper."""
    stages, cited_by = {}, {}
    for key, paper in papers.items():
        cited_by[key] = [q for q in questions.values() if key in q['papers']]
        topic_stages = {topics[t]['group'] for t in paper['topics']}
        stages[key] = [q for q in questions.values() if q['group'] in topic_stages or q in cited_by[key]]
    return stages, cited_by


def addition_badge(data, paper):
    return '**新增 / Added** ' if paper.get('added') == data['updated'] else ''


def render_questions(data, questions, topics, papers):
    core = data['centralQuestion']
    lines = [f'# {core["zh"]} / {core["en"]}', '', core['descZh'], '', core['descEn'], '',
             core['scopeZh'], '', core['scopeEn'], '', '## 协同验证 / Testing coordination', '',
             core['testZh'], '', core['testEn'], '',
             ' · '.join(addition_badge(data, papers[i]) + link(papers[i]['title'], papers[i]['url']) for i in core['papers']), '',
             '## 两个子问题 / Two complementary questions', '']
    for key, q in questions.items():
        lines.append(f'- {link(q["zh"] + " / " + q["en"], "#question-" + key)}')
    lines.extend(['',
             '## 视觉与动作之间的双向信息 / Information exchanged between vision and action', '',
             '| 提供方 / From | 使用方 / To | 传递内容 / Information |', '| --- | --- | --- |'])
    for handoff in data['handoffs']:
        a, b = questions[handoff['a']], questions[handoff['b']]
        value = table_text(f'{handoff["zh"]} / {handoff["en"]}')
        lines.append(f'| {stage_link(a, "")} | {stage_link(b, "")} | {value} |')
    lines.append('')
    for key, question in questions.items():
        lines.extend([anchor('question', key), '', f'## {key.upper()} · {question["zh"]} / {question["en"]}', '',
                      f'**{question["titleZh"]}**', '', f'**{question["titleEn"]}**', '',
                      '### 待检验的假设 / Hypothesis', '', question['descZh'], '', question['descEn'], '',
                      '### 输出 / Output', '', question['outputZh'], '', question['outputEn'], '',
                      '### 研究范围 / Scope', '', question['scopeZh'], '', question['scopeEn'], '',
                      '### 文献证据 / Evidence from the literature', ''])
        for block in question['evidenceBlocks']:
            refs = ' · '.join(addition_badge(data, papers[p]) + link(papers[p]['title'], papers[p]['url']) for p in block['papers'])
            lines.extend([block['zh'], '', block['en'], '', f'文献 / Sources · {refs}', ''])
        lines.extend(['### 诊断实验 / Diagnostic experiment', '', question['testZh'], '', question['testEn'], '',
                      '### 主题与观测指标 / Topics and observables', '',
                      '| 主题 / Topic | 观测指标 / Observables |', '| --- | --- |'])
        for topic_id in question['topics']:
            t = topics[topic_id]
            name = table_text(f'{t["zh"]} / {t["en"]}')
            metrics = table_text(f'{t["metricZh"]} / {t["metricEn"]}')
            lines.append(f'| {name} | {metrics} |')
        lines.extend(['', '### 关联文献与适用范围 / Related papers and their boundaries', ''])
        for pid in question['papers']:
            p = papers[pid]
            lines.append(f'- {addition_badge(data, p)}{link(p["title"], "papers.md#paper-" + pid)} ({p["year"]}) · {p["zh"]}')
        lines.append('')
    return '\n'.join(lines)


def render_papers(data, questions, topics, papers, stages, cited_by):
    lines = ['# 文献索引 / Literature index', '', data['methodology']['zh'], '', data['methodology']['en'], '']
    additions = [p for p in papers.values() if addition_badge(data, p)]
    if additions:
        lines.extend([f'## {data["updated"]} 本次新增 / Added to the atlas ({len(additions)})', ''])
        for p in additions:
            lines.append(f'- {link(p["title"], "#paper-" + p["id"])} ({p["year"]}) · {p["zh"]}')
        lines.append('')
    lines.extend(['## 按研究分支查找 / Find papers by branch', ''])
    for key, question in questions.items():
        lines.append(f'- {stage_link(question)} · {question["zh"]} / {question["en"]}')
    lines.extend(['', '分支关联包括主题归属与子问题直接引用。直接引用另列，便于追溯问题中的论断。', '',
                  'Branch membership includes topic assignments and explicit question citations. The direct-citation column identifies papers listed under each question.', '',
                  '| 文献 / Paper | 年份 / Year | 关联分支 / Branches | 问题直接引用 / Cited by |',
                  '| --- | --- | --- | --- |'])
    ordered = sorted(papers.values(), key=lambda p: (-p['year'], p['title'].casefold(), p['id']))
    for p in ordered:
        pid = p['id']
        membership = ', '.join(stage_link(q) for q in stages[pid])
        direct = ', '.join(stage_link(q) for q in cited_by[pid]) or '—'
        paper_link = table_text(link(p['title'], f'#paper-{pid}'))
        lines.append(f'| {addition_badge(data, p)}{paper_link} | {p["year"]} | {membership} | {direct} |')
    lines.extend(['', '## 逐篇证据与边界 / Evidence and boundaries by paper', ''])
    for p in ordered:
        key = p['id']
        names = ' · '.join(f'{topics[t]["zh"]} / {topics[t]["en"]}' for t in p['topics'])
        source_links = [link('原始记录 / Publication record', p['url'])]
        if p.get('evidenceUrl') and p['evidenceUrl'] != p['url']:
            source_links.append(link('补充来源 / Supporting source', p['evidenceUrl']))
        lines.extend([anchor('paper', key), '', f'### {p["title"]}', '', addition_badge(data, p) + p['zh'], '',
                      f'{p["authors"]} · {p["year"]} · {p["venue"]}', '',
                      f'{PUBLICATIONS[p["type"]]} · {SCOPES[p["scope"]]} · ID `{key}`', '',
                      f'主题 / Topics · {names}', '', p['summaryZh'], '', p['summaryEn'], '',
                      f'**{BOUNDARIES[p["boundaryKind"]]}**', '', p['boundaryZh'], '', p['boundaryEn'], '',
                      ' · '.join(source_links), ''])
    return '\n'.join(lines)


def render_csv(papers, cited_by):
    output = io.StringIO(newline='')
    writer = csv.DictWriter(output, fieldnames=COLUMNS, extrasaction='ignore')
    writer.writeheader()
    for key, paper in papers.items():
        writer.writerow({**paper, 'topics': ';'.join(paper['topics']),
                         'questions': ';'.join(q['id'] for q in cited_by[key])})
    return output.getvalue().encode('utf-8-sig')


def exports(data, topics, questions, papers):
    stages, cited_by = question_membership(questions, topics, papers)
    return {
        'questions.md': render_questions(data, questions, topics, papers).encode('utf-8'),
        'papers.md': render_papers(data, questions, topics, papers, stages, cited_by).encode('utf-8'),
        'evidence.csv': render_csv(papers, cited_by),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--export', action='store_true', help='regenerate the three derived files')
    args = parser.parse_args()
    try:
        data = json.loads((ROOT / 'data.json').read_text(encoding='utf-8'))
        groups, topics, questions, papers = validate(data)
        files = exports(data, topics, questions, papers)
        if args.export:
            for name, content in files.items():
                (ROOT / name).write_bytes(content)
        stale = [name for name, content in files.items()
                 if not (ROOT / name).is_file() or (ROOT / name).read_bytes() != content]
        require(not stale, f'Stale or missing exports: {", ".join(stale)}. Run python validate.py --export.')
    except (ValueError, KeyError, OSError, TypeError) as error:
        parser.exit(1, f'Atlas validation failed: {error}\n')
    print(f'OK: {len(groups)} stages, {len(questions)} research questions, {len(topics)} topics, '
          f'{len(papers)} papers, {len(data["handoffs"])} handoffs and 3 matching exports.')


if __name__ == '__main__':
    main()
