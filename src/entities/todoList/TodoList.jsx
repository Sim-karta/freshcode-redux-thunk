import { useEffect, useState } from 'react'
import classNames from 'classnames'
import { connect } from 'react-redux'
import { ClipLoader } from 'react-spinners'
import { deleteTask, setTasks, updateTask } from '../task/model/tasksSlice'
import styles from './TodoList.module.scss'
import { useGetTasksQuery } from '../task/api/tasksApi'

const TodoList = ({ tasks, setTodos, deleteTaskById, updateTaskById }) => {
  const { data, isFetching, error } = useGetTasksQuery()

  useEffect(() => {
    if (data) {
      setTodos(data)
    }
  }, [data])

  const [editingId, setEditingId] = useState(null)
  const [newBody, setNewBody] = useState('')

  const isOverdue = (deadline, isDone) => {
    if (isDone) {
      return false
    }
    return new Date(deadline) < new Date()
  }

  if (error) {
    return (
      <p className={styles.error} role='alert'>
        Could not load tasks: {error.message}
      </p>
    )
  }

  if (isFetching) {
    return (
      <div className={styles.loader} role='status' aria-label='Loading profile'>
        <ClipLoader color='#4f46e5' size={40} />
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {tasks.map(task => {
        const overdue = isOverdue(task.deadline, task.completed)

        const taskClassNames = classNames(styles.item, {
          [styles.done]: task.completed,
          [styles.overdue]: overdue
        })
        const bodyClassNames = classNames(styles.taskText, {
          [styles.taskTextDone]: task.completed
        })
        const deadlineClassNames = classNames(styles.taskDeadline, {
          [styles.deadlineOverdue]: overdue
        })

        return (
          <li key={task.id} className={taskClassNames}>
            <div className={styles.taskInfo}>
              <input
                type='checkbox'
                className={styles.checkbox}
                checked={task.completed}
                onChange={({ target }) =>
                  updateTaskById(task.id, { completed: target.checked })
                }
              />
              {editingId !== task.id ? (
                <span
                  className={bodyClassNames}
                  onClick={() => {
                    setNewBody(task.title)
                    setEditingId(task.id)
                  }}
                >
                  {task.title}
                </span>
              ) : (
                <input
                  className={styles.taskInput}
                  type='text'
                  value={newBody}
                  onChange={({ target }) => {
                    setNewBody(target.value)
                  }}
                  onBlur={() => {
                    updateTaskById(task.id, { title: newBody })
                    setEditingId(null)
                  }}
                  onKeyDown={({ key }) => {
                    if (key === 'Enter') {
                      updateTaskById(task.id, { title: newBody })
                      setEditingId(null)
                    }
                  }}
                  autoFocus
                />
              )}

              <span className={deadlineClassNames}>({task.deadline})</span>
            </div>

            <button
              className={styles.deleteBtn}
              onClick={() => deleteTaskById(task.id)}
            >
              Видалити
            </button>
          </li>
        )
      })}
    </ul>
  )
}

const mapStateToProps = ({ tasksList }) => tasksList

const mapDispatchToProps = dispatch => ({
  setTodos: tasks => dispatch(setTasks(tasks)),
  deleteTaskById: id => dispatch(deleteTask(id)),
  updateTaskById: (id, body) => dispatch(updateTask({ id, body }))
})

export default connect(mapStateToProps, mapDispatchToProps)(TodoList)
