import { IArticle } from '../interfaces/ijournal';

/**
 * The atelier journal. Every piece is written for this build: the index, the
 * article pages and the links between them all read from this list.
 */
export const ARTICLES: readonly IArticle[] = [
  {
    slug: 'why-an-extrait-opens-slowly',
    kicker: 'The method',
    title: 'Why an extrait opens slowly',
    standfirst:
      'Twenty-two percent is not a boast. It is the reason the first minute smells of almost nothing, and the reason the sixth hour still does.',
    date: '2026-11-12',
    readMinutes: 6,
    sections: [
      {
        paragraphs: [
          'A customer wrote to us last month to say that Oud Cendré had gone off. She had sprayed it on her wrist in the shop, smelled alcohol, and put the bottle back on the counter. We asked her to try it again and to give it ninety seconds. She wrote back the following week to order the hundred.',
          'This is the least glamorous thing about an extrait, and the one worth knowing before you spend money on one. Concentration does not make a perfume louder. It makes it slower.',
        ],
      },
      {
        heading: 'What the percentage means',
        paragraphs: [
          'The number on the card is the share of the bottle given to the concentrate rather than to the alcohol that carries it. An eau de parfum sits somewhere near fifteen percent. Ours run from fifteen to twenty-two, and the difference in wear is not a straight line — it is a change in shape.',
          'At twenty-two percent the alcohol has more work to do. It has to lift a heavier, stickier mass off the skin, and it takes longer to do it. What you smell in the first twenty seconds is mostly the carrier evaporating. What you smell at minute two is the composition beginning to warm.',
        ],
      },
      {
        heading: 'Why the first minute is not the perfume',
        paragraphs: [
          'The top notes are the most volatile materials in the formula: citrus, pink pepper, the sharp green things. They are also the first to leave. On an extrait they are held back by the weight around them, so they arrive late and pass quickly — a short, bright opening that is over before some people have finished reading the label.',
          'Then the middle arrives, and the middle is what we actually composed. Rose absolute, cypriol, iris butter, sandalwood. These materials are heavy enough that they do not travel far from the skin, which is why an extrait is described as sitting close rather than filling a room.',
        ],
      },
      {
        heading: 'How to wear it',
        paragraphs: [
          'Warm skin first. Apply after a shower rather than before you leave the house, so the composition has heat to work with. One press at the base of the throat, one at the wrist, and then leave it alone.',
          'Do not rub. Friction adds heat and breaks the resin down faster, which shortens the wear by hours and flattens the middle into something sweeter than we intended. If you want less, press once. If you want more, apply to the back of the neck rather than the front.',
        ],
      },
    ],
  },
  {
    slug: 'the-oud-that-arrives-in-november',
    kicker: 'Materials',
    title: 'The oud that arrives in November',
    standfirst:
      'One shipment a year, bought by hand, and a rule about what we will not do when it runs short.',
    date: '2026-09-28',
    readMinutes: 7,
    sections: [
      {
        paragraphs: [
          'The oud we use is distilled in Laos and reaches Cairo once a year, in November, in drums that hold about eleven litres each. It is not the largest order the distiller receives and it is not the most valuable, but it is one of the few where the buyer still opens every drum.',
          'Our perfumer, Ines Haddad, does the buying herself. She smells each drum on a paper strip, then on skin, then again after two hours. About a third of what is offered is rejected for being either too sweet or too thin.',
        ],
      },
      {
        heading: 'Bought in small lots',
        paragraphs: [
          'Small lots cost more per kilo than a standing contract, and they are the reason the composition changes slightly from year to year. The 2024 batch of Oud Cendré is smokier than the 2022 because the wood that year was older and had been left to weather longer.',
          'We print the batch year inside the box. If you bought a bottle two years ago and buy another this month, the two will not be identical, and we would rather tell you that than pretend otherwise.',
        ],
      },
      {
        heading: 'Six months of rest',
        paragraphs: [
          'Once the concentrate is blended it goes into stainless steel and stays there for six months, in the dark, at the temperature of the room. Nothing is filtered and nothing is hurried. The mixture changes in that time: the sharp edges round off, the materials bind to each other, and what comes out at the end is a single smell rather than a list of ingredients.',
          'A batch that has not settled does not leave the building. This is the one place where we will delay a release rather than meet a date, and it is why compositions occasionally disappear from the collection for a season.',
        ],
      },
      {
        heading: 'What we refuse',
        paragraphs: [
          'We do not buy from auctions we cannot attend, we do not use a material we cannot trace to a distiller, and we do not top up a batch with a synthetic oud when the real one runs out. When it runs out, the composition is listed as sold out until the next November.',
          'That is an unpopular rule in a shop. It is also the reason the three sold-out compositions on the collection page are sold out rather than quietly reformulated.',
        ],
      },
    ],
  },
  {
    slug: 'wearing-amber-through-a-cairo-summer',
    kicker: 'The ritual',
    title: 'Wearing amber through a Cairo summer',
    standfirst:
      'A heavy composition is not a winter rule. It is a question of how much you apply and when.',
    date: '2026-07-05',
    readMinutes: 5,
    sections: [
      {
        paragraphs: [
          'Every July someone writes to ask whether Ambre Fume is appropriate for the heat. The question assumes that amber belongs to December, which is a European habit rather than a rule of the material.',
          'In Cairo the fragrance is worn all year, and it is worn differently. The heat does most of the projection for you; the work is in keeping the composition from becoming a cloud.',
        ],
      },
      {
        heading: 'One press, not two',
        paragraphs: [
          'In winter we suggest two presses. Between June and September, use one, and apply it where the skin is coolest — the back of the neck, the inside of the forearm. Warm skin at the throat will push an amber into the room within ten minutes.',
          'If you want the scent closer, apply to fabric rather than skin. Linen holds it for a day and releases it slowly, and the dry-down reads greener because it never mixes with the heat of the body.',
        ],
      },
      {
        heading: 'The evening turn',
        paragraphs: [
          'Amber behaves differently after sunset. As the air cools, the resin stops rising and settles against the skin, and what was too much at two in the afternoon is exactly right at nine.',
          'The practical version: apply once in the morning for the day, and if you are going out, add a single press to the wrist rather than re-applying everything. Two applications of an eighteen percent concentrate is a great deal of material.',
        ],
      },
    ],
  },
];

export function findArticle(slug: string): IArticle | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

/** The three most recent pieces, for the journal index and the article footers. */
export function recentArticles(except?: string): readonly IArticle[] {
  return ARTICLES.filter((article) => article.slug !== except).slice(0, 3);
}
