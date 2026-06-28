import { card } from '../assets'
import styles, { layout } from '../style'
import Button from './Button'

function CardDeal() {
  return (
    <section className={layout.section}>
      <div className={layout.sectionInfo}>
        <h2 className={styles.heading2}>Find a better card deal <br className='sm:block hidden'/> in few easy</h2>
        <p className={`${styles.paragraph} max-w-117.5 mt-5`}>Lorem ipsum dolor sit amet consectetur adipisicing elit. A, unde non. Velit rem expedita ut, magni ipsam excepturi ipsa omnis voluptatum a possimus quia minus soluta suscipit debitis est aliquam.</p>
        <Button styles='mt-10'/>
      </div>

      <div className={layout.sectionImg}>
        <img src={card} alt='card' className='w-full h-full'/>
      </div>
    </section>
  )
}

export default CardDeal