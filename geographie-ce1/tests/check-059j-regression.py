#!/usr/bin/env python3
"""Run the unchanged English culture test with a browser launch suited to the runner.

The legacy test's __main__ hard-codes --single-process/--no-zygote.
Standard Chrome on GitHub Actions closed the browser before assertions.
Import its unchanged test() function and use the standard browser process model.
"""
import argparse,runpy
from pathlib import Path
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--chromium',default='/tmp/chromium');args=ap.parse_args()
root=Path(__file__).resolve().parents[2]
legacy=runpy.run_path(str(root/'anglais-ce1/tests/check-058k.py'),run_name='mr_geo_legacy_058k')
try:
 with sync_playwright() as pw:
  for w in [320,390,428]:
   flags=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']
   if args.chromium=='/tmp/chromium':flags+=['--single-process','--no-zygote']
   br=pw.chromium.launch(executable_path=args.chromium,args=flags)
   try:legacy['test'](br,w)
   finally:br.close()
finally:legacy['server'].shutdown()
