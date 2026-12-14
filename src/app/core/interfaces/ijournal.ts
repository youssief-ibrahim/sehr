/** One article in the maison's journal. */
export interface IArticleSection {
  /** Omitted on the opening section, which runs under the standfirst. */
  readonly heading?: string;
  readonly paragraphs: readonly string[];
}

export interface IArticle {
  readonly slug: string;
  /** The register the piece sits in, printed above the title. */
  readonly kicker: string;
  readonly title: string;
  readonly standfirst: string;
  /** ISO date, formatted on the page. */
  readonly date: string;
  readonly readMinutes: number;
  readonly sections: readonly IArticleSection[];
}
