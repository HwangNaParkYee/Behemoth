import { cx } from '../../lib/cx';

export default function Container({ as: Tag = 'div', wide = false, className, children }) {
  return <Tag className={cx('mx-auto w-full px-5 sm:px-8', wide ? 'max-w-[1440px]' : 'max-w-[1120px]', className)}>{children}</Tag>;
}
