import type { Periode, Region } from '../types';

export const periodes: Periode[] = [
  { id: 'moyen-age', label: 'Moyen Âge', debut: 500, fin: 1499 },
  { id: 'temps-modernes', label: 'Temps modernes', debut: 1500, fin: 1799 },
  { id: 'xixe', label: 'XIXe siècle', debut: 1800, fin: 1899 },
  { id: 'xxe', label: 'XXe siècle', debut: 1900, fin: 1999 },
  { id: 'contemporain', label: 'Aujourd’hui', debut: 2000, fin: 2100 }
];

export const regions: Region[] = [
  { id: 'france', label: 'France', description: 'Pratiques et formes présentes sur le territoire français, sans appartenance régionale unique.' },
  { id: 'europe', label: 'Europe', description: 'Circulations et ressemblances avec des pratiques européennes plus larges.' },
  { id: 'ile-de-france', label: 'Île-de-France', description: 'Repères associés aux cours, aux villes et aux échanges du royaume.' },
  { id: 'bretagne', label: 'Bretagne', description: 'Traditions textiles et coiffes régionales, avec de nombreuses variantes locales.' },
  { id: 'alsace', label: 'Alsace', description: 'Coiffes et costumes traditionnels des sociétés alsaciennes.' },
  { id: 'bearn', label: 'Béarn', description: 'Savoirs textile et formes associées au béret béarnais.' },
  { id: 'poitou', label: 'Poitou', description: 'Coiffes et costumes du Poitou, avec des variantes locales documentées dans la Vienne.' },
  { id: 'normandie', label: 'Normandie', description: 'Coiffes et costumes normands, avec des formes et des matières documentées par objets.' },
  { id: 'corse', label: 'Corse', description: 'Sujets corses représentés dans les collections, sans déduction du lieu de réalisation.' },
  { id: 'guyane', label: 'Guyane', description: 'Représentations liées à Cayenne et à la Guyane, avec leurs limites iconographiques.' },
  { id: 'antilles', label: 'Antilles', description: 'Représentations de costumes et de coiffes antillaises, sans attribution insulaire non attestée.' },
  { id: 'bourgogne', label: 'Bourgogne', description: 'Coiffes et costumes bourguignons, avec des variantes documentées à Mâcon et Tournus.' },
  { id: 'ain', label: 'Ain / Pays de l’Ain', description: 'Coiffes et costumes de l’Ain, avec des variantes documentées à Pont-de-Vaux et dans le département.' },
  { id: 'vendee', label: 'Vendée', description: 'Coiffes et éléments de coiffes vendéens, avec des localisations communales attestées.' },
  { id: 'limousin', label: 'Limousin', description: 'Coiffes et éléments de coiffes limousins, avec des localisations à Brive-la-Gaillarde et Limoges.' }
];

export const typeLabels: Record<string, string> = {
  'capuchon': 'Capuchon',
  'coiffe': 'Coiffe',
  'bonnet': 'Bonnet',
  'beret': 'Béret',
  'kepi': 'Képi',
  'toque': 'Toque'
};

export const usageLabels: Record<string, string> = {
  'quotidien': 'Quotidien',
  'fete': 'Fête',
  'ceremonie': 'Cérémonie',
  'religieux': 'Religieux',
  'professionnel': 'Professionnel',
  'militaire': 'Militaire',
  'symbolique': 'Symbolique',
  'rituel': 'Rituel'
};

export const periodeLabel = (id: string) => periodes.find((periode) => periode.id === id)?.label ?? id;
export const regionLabel = (id: string) => regions.find((region) => region.id === id)?.label ?? id;
export const usageLabel = (id: string) => usageLabels[id] ?? id;
export const typeLabel = (id: string) => typeLabels[id] ?? id;
