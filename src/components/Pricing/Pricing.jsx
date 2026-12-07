import { motion } from 'motion/react';
import { Info } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Text from '../ui/Text';
import { SERVICE_ICONS } from '../ui/serviceIcons';
import { pricing } from '../../data/content';
import './Pricing.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * 6. Pricing, set as one rate sheet: the service with a published rate (Bookkeeping) has
 * the tall panel on the left; Catch-Up and Payroll stack on the right. Hairlines divide
 * the three, and the note sits under the sheet.
 */
export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <SectionHeading title={pricing.title} align="left" />

        <Reveal className="rates" y={36}>
          {pricing.plans.map((plan) => {
            const Icon = SERVICE_ICONS[plan.key];
            return (
              <article
                key={plan.key}
                className={`rate rate--${plan.key}${plan.price ? ' rate--featured' : ''}`}
              >
                <header className="rate__head">
                  <span className="rate__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <h3 className="rate__name">{plan.name}</h3>
                </header>

                <div className="rate__body">
                  {plan.price && (
                    <p className="rate__price">
                      <span className="rate__figure">
                        <motion.span
                          className="rate__marker"
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 1 }}
                          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                        />
                        <strong>{plan.price}</strong>
                      </span>{' '}
                      <span className="rate__unit">{plan.unit}</span>
                    </p>
                  )}

                  <p className="rate__text">{plan.text}</p>

                  {plan.table && (
                    <table className="rate__table">
                      <thead>
                        <tr>
                          {plan.table.head.map((h) => (
                            <th key={h} scope="col">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {plan.table.rows.map(([range, price]) => (
                          <tr key={range}>
                            <td>{range}</td>
                            <td>
                              <Text>{price}</Text>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </article>
            );
          })}
        </Reveal>

        <Reveal as="p" className="pricing__note" delay={0.1} y={16}>
          <Info size={16} aria-hidden="true" />
          <span>
            <Text>{pricing.note}</Text>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
