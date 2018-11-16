import { trigger, transition, style, stagger, animate, keyframes, query } from '@angular/animations';

export const productListAnim = trigger('productListAnim', [
  transition('* => *', [
    query(':enter', style({ opacity: 0 }), { optional: true }),

    query(
      ':enter',
      stagger('500ms', [
        animate(
          '1s ease-in',
          keyframes([
            style({ opacity: 0, transform: 'translateY(-75%)', offset: 0 }),
            style({
              opacity: 0.5,
              transform: 'translateY(35px)',
              offset: 0.3
            }),
            style({ opacity: 1, transform: 'translateY(0)', offset: 1.0 })
          ])
        )
      ]),
      { optional: true }
    )
  ])
]);
