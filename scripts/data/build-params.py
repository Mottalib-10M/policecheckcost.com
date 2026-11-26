#!/usr/bin/env python3
"""Écrit src/data/params-2026.json. Chaque valeur est recopiée de la source officielle citée (lue le 2026-11-26) ;
aucune valeur sans source. Relancer après toute relecture : python3 scripts/data/build-params.py"""
import json, os
R = '2026-11-26'
S = {
 # Canada
 'rcmpFees': ('https://www.rcmp.ca/en/criminal-records/criminal-record-checks/processing-times-and-fees', 'RCMP, Processing times and fees (certified criminal record checks)', '2025-05-21'),
 'rcmpChecks': ('https://www.rcmp.ca/en/criminal-records/criminal-record-checks', 'RCMP, Criminal record checks', '2025-10-03'),
 'rcmpTypes': ('https://www.rcmp.ca/en/criminal-records/criminal-record-checks/types-certified-criminal-record-checks', 'RCMP, Types of certified criminal record checks', '2026-01-14'),
 'rcmpVsc': ('https://www.rcmp.ca/en/criminal-records/criminal-record-checks/vulnerable-sector-checks', 'RCMP, Vulnerable sector checks', '2026-01-14'),
 'pbcEligible': ('https://www.canada.ca/en/parole-board/services/record-suspensions/who-is-eligible-for-a-record-suspension.html', 'Parole Board of Canada, Who is eligible for a record suspension', '2022-06-08'),
 'pbcApply': ('https://www.canada.ca/en/parole-board/services/record-suspensions/applying-for-a-record-suspension.html', 'Parole Board of Canada, Applying for a record suspension', '2026-11-16'),
 'cra': ('https://laws-lois.justice.gc.ca/eng/acts/C-47/page-1.html', 'Justice Laws, Criminal Records Act (R.S.C. 1985, c. C-47), s. 4', '2026-11-12'),
 # Irlande
 'gardaVetting': ('https://vetting.garda.ie/', 'Garda National Vetting Bureau, e-vetting', None),
 'gardaFaq': ('https://vetting.garda.ie/Help/FAQ', 'Garda National Vetting Bureau, Frequently asked questions', None),
 'nvbAct': ('https://revisedacts.lawreform.ie/eli/2012/act/47/revised/en/html', 'Law Reform Commission, National Vetting Bureau (Children and Vulnerable Persons) Act 2012, revised (s. 14A, Schedule 3)', '2026-06-23'),
 'ieSpentAct': ('https://revisedacts.lawreform.ie/eli/2016/act/4/revised/en/html', 'Law Reform Commission, Criminal Justice (Spent Convictions and Certain Disclosures) Act 2016, revised (s. 5)', '2025-04-02'),
 # Nouvelle-Zélande
 'nzRecords': ('https://www.justice.govt.nz/criminal-records/', 'Ministry of Justice (NZ), Criminal records', None),
 'nzOwn': ('https://www.justice.govt.nz/criminal-records/get-your-own/', 'Ministry of Justice (NZ), Get your own criminal record', '2025-12-18'),
 'nzCleanSlate': ('https://www.justice.govt.nz/criminal-records/clean-slate/', 'Ministry of Justice (NZ), Clean Slate scheme', '2026-09-09'),
 'nzPoliceClear': ('https://www.justice.govt.nz/criminal-records/police-clearance/', 'Ministry of Justice (NZ), Police clearances and vetting', '2020-03-11'),
 'nzPoliceVetting': ('https://www.police.govt.nz/advice-services/businesses-and-organisations/nz-police-vetting-service', 'New Zealand Police, NZ Police Vetting Service', None),
}
AU_SOURCES = {}
AU = None
p = os.path.join(os.path.dirname(__file__), 'au.json')
if os.path.exists(p):
    a = json.load(open(p)); AU_SOURCES = a.pop('sources'); AU = a
sources = {}
for k, (u, l, pub) in {**S, **{k: tuple(v) for k, v in AU_SOURCES.items()}}.items():
    sources[k] = {'url': u, 'label': {'en': l}}
    if pub: sources[k]['published'] = pub
out = {
 'year': 2026, 'retrieved_at': R, 'valid_from': '2026-01-01', 'valid_to': '2027-12-31',
 'exemple': {'description': {'en': 'Example: one conviction 8 years ago, a fine, no prison, for a paid job'}, 'valeurs': {'years': 8}},
 'sources': sources,
 'au': AU,
 'ca': {
   'rcmp': {'fee': 25, 'freePurposes': ['volunteer', 'immigration', 'citizenship'], 'noMatchDays': 3, 'manualDays': 120, 'src': 'rcmpFees'},
   'suspension': {'fee': 50, 'waits': {'pre2010': {'summary': 3, 'indictable': 5}, 'midRange': [3, 10], 'post2012': {'summary': 5, 'indictable': 10}}, 'src': 'pbcEligible'},
 },
 'ie': {
   'vetting': {'years': 7, 'adultAge': 18, 'src': 'nvbAct'},
   'spent': {'years': 7, 'adultAge': 18, 'maxPrisonMonths': 12, 'suspendedMaxYears': 2, 'src': 'ieSpentAct'},
 },
 'nz': {
   'moj': {'fee': 0, 'workingDays': 20, 'oneWeekShare': 0.9, 'src': 'nzOwn'},
   'cleanSlate': {'years': 7, 'src': 'nzCleanSlate'},
   # NZ Police Vetting Service, lu le 2026-11-26 : niveau de service de 20 jours ouvrés, non tenu au 22/11/2026
   # (26,26 % des demandes à 20 jours ouvrés, 96,34 % en 35 jours ouvrés).
   'vetting': {'serviceDays': 20, 'asOf': '2026-11-22', 'shareAtService': 0.2626, 'laterDays': 35, 'shareByLater': 0.9634, 'src': 'nzPoliceVetting'},
 },
}
json.dump(out, open(os.path.join(os.path.dirname(__file__), '../../src/data/params-2026.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', len(sources), 'sources', 'AU' if AU else 'sans AU')
