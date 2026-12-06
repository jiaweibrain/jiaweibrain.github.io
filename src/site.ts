export const owner = 'Jia Wei Lwee';
export const linkedIn = 'https://sg.linkedin.com/in/jiaweilwee';
export const github = 'https://github.com/jiaweibrain';

export const navigation = [
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Résumé', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
];

const dateFormat = new Intl.DateTimeFormat('en-SG', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}
