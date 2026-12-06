import { useEffect } from 'react'
import { connect } from 'react-redux'
import { getUserThunk } from '../user/model/userSlice'
import { ClipLoader } from 'react-spinners'
import styles from './UserCard.module.scss'

const UserCard = ({ user, isFetching, error, getUser }) => {
  useEffect(() => {
    getUser()
  }, [getUser])

  if (error) {
    return (
      <p className={styles.error} role='alert'>
        Could not load profile: {error.message}
      </p>
    )
  }

  if (isFetching || !user?.name || !user?.login) {
    return (
      <div className={styles.loader} role='status' aria-label='Loading profile'>
        <ClipLoader color='#4f46e5' size={40} />
      </div>
    )
  }

  const fullName = `${user.name.first} ${user.name.last}`

  return (
    <article className={styles.card} aria-label='User profile'>
      <div className={styles.header}>
        {user.picture?.large ? (
          <img
            className={styles.avatar}
            src={user.picture.large}
            alt={fullName}
          />
        ) : (
          <div className={styles.avatarFallback} aria-hidden='true'>
            {user.name.first}
            {user.name.last}
          </div>
        )}
        <div className={styles.identity}>
          <h3 className={styles.name}>{fullName}</h3>
          <p className={styles.username}>@{user.login.username}</p>
        </div>
      </div>

      <dl className={styles.details}>
        <div className={styles.detail}>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </dd>
        </div>
      </dl>
    </article>
  )
}

const mapStateToProps = ({ userCard }) => ({
  user: userCard.user,
  isFetching: userCard.isFetching,
  error: userCard.error
})

const mapDispatchToProps = dispatch => ({
  getUser: () => dispatch(getUserThunk())
})

export default connect(mapStateToProps, mapDispatchToProps)(UserCard)
