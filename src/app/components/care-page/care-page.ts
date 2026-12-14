import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FREE_DELIVERY_OVER } from '../../core/data/site.data';
import { formatEgp } from '../../core/interfaces/iproduct';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-care-page',
  imports: [RouterLink, Crumbs, Icon],
  templateUrl: './care-page.html',
  styleUrl: './care-page.css',
})
export class CarePage {
  protected readonly crumbs: readonly Crumb[] = [{ label: 'Home', route: '/' }, { label: 'Care' }];
  protected readonly freeOver = formatEgp(FREE_DELIVERY_OVER);

  protected readonly faqs = [
    {
      question: 'How long does delivery take inside Egypt?',
      answer:
        'Cairo and Giza are usually next day. Everywhere else in Egypt is two to four working days. Each order is dispatched with a tracking number sent to the email you give at checkout.',
    },
    {
      question: 'Can I open the bottle before I decide?',
      answer:
        'Not the flacon, no. Returns are accepted within 30 days while the bottle is unopened. If you want to try before you commit, the Discovery Set holds five 2 ml vials for exactly that.',
    },
    {
      question: 'Why are three compositions sold out?',
      answer:
        'Because a material ran out. We do not reformulate to cover a shortage, so the composition stays off the shelf until the next batch has rested six months and been released.',
    },
    {
      question: 'Do you ship outside Egypt?',
      answer:
        'Yes, to the Gulf and the European Union, with duties calculated at checkout. If your country is not listed, write to the atelier and we will quote it.',
    },
    {
      question: 'Is the bag I build here saved?',
      answer:
        'It is kept in your own browser, on this device, so a reload does not lose it. Nothing is sent anywhere until you place the order.',
    },
  ];
}
