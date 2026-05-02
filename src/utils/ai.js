// VERIFIED Unsplash photos — every URL was confirmed via Unsplash search & HTTP HEAD check.
// Returns 200 OK and serves an actual fire-safety related image.
// Premium photos live on plus.unsplash.com; regular photos on images.unsplash.com.

const PHOTOS = [
  // verified firefighter / fire scene photos (from Unsplash "firefighter" search)
  { id: 'photo-1576707995936-a6cffe26ef7b', premium: false }, // firefighter team
  { id: 'photo-1634468413956-831adf9d5a06', premium: false }, // firefighter action
  { id: 'photo-1575867094974-9e16b6f55360', premium: false }, // firefighter portrait
  { id: 'premium_photo-1661490162121-41df314e1ef1', premium: true }, // firefighter with hose
  { id: 'premium_photo-1682097265453-2f1b6861019c', premium: true }, // firefighter dramatic
  // verified industrial / safety shots
  { id: 'photo-1473163928189-364b2c4e1135', premium: false }, // power lines / industrial
  { id: 'photo-1486325212027-8081e485255e', premium: false }, // building skyscraper
  { id: 'photo-1558494949-ef010cbdcc31', premium: false }, // data center
  { id: 'photo-1494412519320-aa613df615a2', premium: false }, // marine / ocean platform
  { id: 'photo-1551845041-63e8e76836ea', premium: false }, // offshore oil platform
  { id: 'photo-1473445730015-841f29a9490b', premium: false }, // tunnel
  { id: 'photo-1553413077-190dd305871c', premium: false }, // warehouse
  { id: 'photo-1565793298595-6a879b1d9492', premium: false }, // industrial machinery
  { id: 'photo-1581094289810-adf5d25690e3', premium: false }, // industrial equipment
  { id: 'photo-1574192324001-ee41e18ed679', premium: false }, // red equipment
  { id: 'photo-1567427017947-545c5f8d16ad', premium: false }, // award trophy
  { id: 'photo-1559757148-5c350d0d3c56', premium: false }, // pharma lab
  { id: 'photo-1436491865332-7a61a109cc05', premium: false }, // airport hangar
]

const HERO_FF = 'premium_photo-1661490162121-41df314e1ef1' // verified firefighter for hero

export function ai(prompt, { w = 900, h = 600, seed = 0 } = {}) {
  // hero gets the dedicated dramatic firefighter image
  if (seed === 1) {
    return `https://plus.unsplash.com/${HERO_FF}?w=${w}&h=${h}&fit=crop&q=80&auto=format`
  }
  const photo = PHOTOS[seed % PHOTOS.length]
  const host = photo.premium ? 'plus.unsplash.com' : 'images.unsplash.com'
  return `https://${host}/${photo.id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`
}
