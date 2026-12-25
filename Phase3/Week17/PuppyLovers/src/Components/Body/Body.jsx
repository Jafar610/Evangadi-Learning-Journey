import puppy1 from "../../assets/images/puppy-1.jpg"
import puppy2 from "../../assets/images/puppy-2.jpg"
import puppy3 from "../../assets/images/puppy-3.jpg"
import puppy4 from "../../assets/images/puppy-4.jpg"
import styles from "./Body.module.css"
function Body() {
  return (
     <section>
      <div className={styles.containerWrapper}>
        <div className={styles.containerOne}>
          <div>
            <img src={puppy1} alt="puppy-1" />
          </div>

          <div className={styles.missingPuppy}>
            <p>Puppy Missing Here!!</p>
          </div>
          <div>
            <img src={puppy2} alt="puppy-2" />
          </div>
        </div>

        <div className={styles.morePuppies}>
          <h2>More Puppies</h2>
        </div>

        <div className={styles.containerTwo}>
          <div>
            <img src={puppy3} alt="puppy-3" />
          </div>
          <div>
            <img src={puppy4} alt="puppy-4" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Body