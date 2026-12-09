export const owner = 'Jia Wei Lwee';
export const linkedIn = 'https://sg.linkedin.com/in/jiaweilwee';
export const github = 'https://github.com/jiaweibrain';

const dateFormat = new Intl.DateTimeFormat('en-SG', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}
