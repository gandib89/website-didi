// Photo paths in content are relative to public/assets/ unless they start with "/".
export const assetUrl = (path: string) => (path.startsWith('/') ? path : `/assets/${path}`)

const NTC = 'Nepal Telecom Manager as a Mentor programme'
const photo = (n: number, alt: string): [string, string] => [`/assets/programmes/ntc-mentor/${n}.jpg`, alt]

export const PHOTOS = {
  flipchart: photo(1, `Participants working at a flip chart, ${NTC}`),
  opening: photo(2, `Speakers addressing the room, ${NTC}`),
  room: photo(3, `Participants seated in the training room, ${NTC}`),
  group: photo(4, `Group photo of participants and trainers, ${NTC}`),
  tableTalk: photo(5, `Participants talking at a table, ${NTC}`),
  discussion: photo(6, `A small-group discussion, ${NTC}`),
  trainer: photo(7, `A trainer leading a session, ${NTC}`),
  sharing: photo(8, `A participant speaking to the group, ${NTC}`),
}
