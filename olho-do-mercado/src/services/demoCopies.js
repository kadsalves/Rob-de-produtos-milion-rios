export const angles = ['emocional', 'fomo', 'barganha', 'social', 'cta']

export const formatPrice = value => Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function demoCopies(offer) {
  const price = formatPrice(offer.price)
  const fallback = [
    `Sabe quando um detalhe deixa a rotina mais gostosa? O produto ${offer.title} pode ser esse pequeno achado. Dá uma olhada na descrição e imagina como ele caberia no seu dia a dia. Se fizer sentido para você, clica no link da bio e confere as condições na loja.`,
    `De olho em ${offer.title}? Antes de decidir, veja o estoque e o preço atual na loja. As condições podem mudar, então vale conferir a disponibilidade se essa oferta combina com o que você estava procurando. Manda mensagem se quiser tirar alguma dúvida.`,
    `${offer.title} por ${price}, com ${offer.discount}% de desconto anunciado. Compare o valor final, incluindo frete, e confira as condições para seu CEP antes de fechar o pedido. Link nos comentários.`,
    `Pensando em levar ${offer.title}? Vale olhar as avaliações disponíveis na página do produto e comparar as experiências de quem comprou. Procure comentários recentes, fotos de compradores e informações sobre a entrega. Se a loja publicar depoimentos, veja no link e decida com mais contexto.`,
    `Já tinha visto ${offer.title} por ${price}? Antes de decidir, dá uma olhada no que vem no anúncio. Link nos comentários.`
  ]
  return fallback
}
