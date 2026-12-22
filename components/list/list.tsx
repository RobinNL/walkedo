import Image from "next/image";

export interface ListProps {
    items: string[];
}

import Styles from './list.module.scss';

export const WalkedoList = (props: ListProps) => {

    return (
        <ul className={Styles.benefitList}>
            {
                props.items.map(item => (<li key={item}>
                    <Image src={'/images/dog-paw.svg'} className={Styles.benefitListIcon}
                           alt={''} width={22} height={22}/>
                    {item}
                </li>))
            }
        </ul>
    )

}
