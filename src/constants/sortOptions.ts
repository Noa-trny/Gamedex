// options de tri du endpoint /games : chaque champ proposé dans les 2 sens
export interface SortOption {
  value: string;
  label: string;
}

const ORDERABLE_FIELDS: ReadonlyArray<{ field: string; label: string }> = [
  { field: 'name', label: 'Nom' },
  { field: 'released', label: 'Date de sortie' },
  { field: 'added', label: 'Popularité' },
  { field: 'created', label: "Date d'ajout" },
  { field: 'updated', label: 'Dernière mise à jour' },
  { field: 'rating', label: 'Note' },
  { field: 'metacritic', label: 'Metacritic' },
];

export const SORT_OPTIONS: ReadonlyArray<SortOption> = [
  { value: '', label: 'Pertinence' },
  ...ORDERABLE_FIELDS.flatMap(({ field, label }) => [
    { value: field, label: `${label} (croissant)` },
    { value: `-${field}`, label: `${label} (décroissant)` },
  ]),
];
