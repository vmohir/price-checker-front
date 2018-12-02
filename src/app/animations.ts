import { trigger, transition, style, stagger, animate, keyframes, query, group, useAnimation, animation } from '@angular/animations';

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

const popInAnimation = animation(
  animate(
    '350ms cubic-bezier(0.68, -0.55, 0.27, 1.55)',
    keyframes([style({ opacity: 0, transform: 'scale(0.7)', offset: 0 }), style({ opacity: 1, transform: 'scale(1)', offset: 1.0 })])
  )
);
const popOutAnimation = animation(
  animate(
    '350ms cubic-bezier(0.68, -0.55, 0.27, 1.55)',
    keyframes([style({ opacity: 1, transform: 'scale(1)', offset: 0 }), style({ opacity: 0, transform: 'scale(0.7)', offset: 1.0 })])
  )
);

export const childrenEnterPopIn = trigger('childrenEnterPopIn', [
  transition(
    '* => *',
    group([
      query(':enter', [style({ opacity: 0 }), useAnimation(popInAnimation)], { optional: true }),
      query(':leave', [style({ opacity: 1 }), useAnimation(popOutAnimation)], { optional: true })
    ])
  )
]);
