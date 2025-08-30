import styles from "./CardList.module.css";
export default function CardList() {

    return (
        <div className={styles.ServiceItem}>
            <li className={styles.card} >
                <div className={styles.ProfileAvatar}>
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
                        alt="Avatar"
                    />
                </div>

                <div className={styles.info}>
                    <div className={styles.name}>{'Encontre Agora LTDA'}</div>
                    <div className={styles.footer}>
                        <div className={styles.local}>
                            {'endereço tal, rua tal, numero tal'}
                        </div>
                        <div className={styles.stars}>
                            ⭐⭐⭐⭐⭐
                        </div>
                    </div>
                </div>

            </li>


        </div>
    );
};