#!/usr/bin/env python3
"""Render the panel's own usage page into the SPA's public/panel.

Same approach as extract_monitoring.py: the real template is rendered with
Jinja against demo data in the shapes UsageAdmin.index passes (daily_series,
forecast_series, top_users, summary), and the inline script is pulled out
into usage-live.js because innerHTML never executes it.
"""
import datetime
import os
import re

from extract_monitoring import OUT, make_env


def demo_context():
    today = datetime.date.today()
    daily = []
    for i in range(30):
        day = today - datetime.timedelta(days=29 - i)
        gb = round(38 + (i * 7) % 23 + (i % 6) * 2.4 + (12 if i in (9, 21) else 0), 2)
        online = 40 + (i * 5) % 27
        daily.append({'date': day.strftime('%m/%d'), 'usage_gb': gb, 'online': online})
    avg7 = round(sum(d['usage_gb'] for d in daily[-7:]) / 7, 2)
    forecast = [{'date': (today + datetime.timedelta(days=i)).strftime('%m/%d'), 'usage_gb': avg7}
                for i in range(1, 8)]
    names = ['علی', 'مریم', 'رضا', 'سارا', 'امیر', 'نگار', 'حسین', 'لیلا']
    top = [{'name': n, 'usage_gb': round(96 - k * 10.5, 2), 'limit_gb': 100 if k % 3 else 0}
           for k, n in enumerate(names)]
    total = round(sum(d['usage_gb'] for d in daily), 2)
    peak = max(daily, key=lambda d: d['usage_gb'])
    days_in_month, elapsed = 30, today.day
    so_far = round(sum(d['usage_gb'] for d in daily[-elapsed:]), 2)
    summary = {
        'total_30d_gb': total,
        'total_prev_gb': round(total * 0.88, 2),
        'total_change_pct': 12.4,
        'today_gb': daily[-1]['usage_gb'],
        'avg_daily_gb': round(total / 30, 2),
        'avg_change_pct': 12.4,
        'avg_online': round(sum(d['online'] for d in daily) / 30, 1),
        'peak_gb': peak['usage_gb'],
        'peak_date': peak['date'],
        'active_users': 47,
        'total_users': 128,
        'month_so_far_gb': so_far,
        'projected_month_gb': round(so_far / max(elapsed, 1) * days_in_month, 2),
        'month_progress_pct': round(elapsed / days_in_month * 100),
    }
    return {'daily_series': daily, 'forecast_series': forecast, 'top_users': top, 'summary': summary}


def main():
    from extract_monitoring import LANGS, set_lang
    ctx = demo_context()
    for lang in LANGS:
        set_lang(lang)
        html = make_env().get_template('usage.html').render(**ctx)
        html = re.sub(r'<script src="[^"]*chart\.umd\.min\.js"[^>]*></script>', '', html)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'usage{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'usage{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(scripts) + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'usage[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
