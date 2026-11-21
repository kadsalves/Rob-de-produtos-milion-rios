import { randomUUID } from 'node:crypto'

import { scrapeShopeeMock } from './demoOffers.js'
export { demoIcon } from './demoOffers.js'

export async function seedDemoOffers(database) {
  await database.transaction(async db => {
    const { rows } = await db.query('SELECT id FROM offers LIMIT 1')
    if (rows.length) return
    for (const offer of scrapeShopeeMock()) {
      await db.query(
        `INSERT INTO offers (id,title,price,discount,category,image_url,marketplace,demand_level,stock_level,destination_url)
         VALUES ($1,$2,$3,$4,$5,$6,'Shopee',$7,$8,$9)`,
        [randomUUID(), offer.title, offer.price, offer.discount, offer.category, offer.image,
          offer.demand, offer.stock, offer.destination])
    }
  })
}
