export const irelandSpsvExamId = '277';
export const irelandSpsvPath = '/en/ireland-spsv-industry-knowledge';
export const irelandSpsvGuideSlug = 'how-to-prepare-for-ireland-spsv-industry-knowledge-test';
export const irelandSpsvQuestionCount = 54;

export const irelandSpsvForms = [
  { version: 20261201, label: 'Set A', questionBase: 8_700_000_000, versionId: '8900002771', choiceBase: 9_400_000_000 },
  { version: 20261202, label: 'Set B', questionBase: 8_800_000_000, versionId: '8900002772', choiceBase: 9_500_000_000 },
] as const;

export function irelandSpsvForm(version: number) {
  return irelandSpsvForms.find(form => form.version === version);
}

export function irelandSpsvFormPath(version: number) {
  return `${irelandSpsvPath}?verNbr=${version}&count=${irelandSpsvQuestionCount}`;
}

export function irelandSpsvQuestionId(index: number, version: number) {
  const form = irelandSpsvForm(version);
  return form ? String(form.questionBase + Number(irelandSpsvExamId) * 1000 + index + 1) : undefined;
}
