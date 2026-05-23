import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteReview, editReview } from '../../store/reviewsSlice'
import { timeAgo } from '../../utils/timeUtils'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import toast from 'react-hot-toast'
import clsx from 'clsx'

/**
 * Displays a single review with edit/delete for own reviews
 */
export default function ReviewCard({ review, movieId, isOwn = false }) {
  const dispatch = useDispatch()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editOpen,   setEditOpen]   = useState(false)
  const [editBody,   setEditBody]   = useState(review.body)
  const [editRating, setEditRating] = useState(review.rating)

  function handleDelete() {
    dispatch(deleteReview({ movieId, reviewId: review.id }))
    toast('Review deleted', { icon: '🗑️' })
    setDeleteOpen(false)
  }

  function handleEdit() {
    if (editBody.trim().length < 20) return
    dispatch(editReview({ movieId, reviewId: review.id, body: editBody.trim(), rating: editRating }))
    toast.success('Review updated!')
    setEditOpen(false)
  }

  return (
    <>
      <article className="bg-surface-800 border border-surface-700 rounded-xl p-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-surface-950 font-bold text-sm flex-shrink-0"
              aria-hidden="true"
            >
              {review.author[0].toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-100">{review.author}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <StarMini rating={review.rating} />
                <time
                  dateTime={review.createdAt}
                  className="text-xs text-neutral-500"
                >
                  {timeAgo(review.createdAt)}
                </time>
                {review.editedAt && (
                  <span className="text-2xs text-neutral-600">(edited)</span>
                )}
              </div>
            </div>
          </div>

          {/* Own review actions */}
          {isOwn && (
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={() => setEditOpen(true)}
                aria-label="Edit review"
                className="text-neutral-400 hover:text-brand-400"
              >
                <EditIcon />
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => setDeleteOpen(true)}
                aria-label="Delete review"
                className="text-neutral-400 hover:text-error"
              >
                <TrashIcon />
              </Button>
            </div>
          )}
        </div>

        {/* Body */}
        <p className="mt-3 text-sm text-neutral-300 leading-relaxed">{review.body}</p>
      </article>

      {/* Delete confirmation modal */}
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete Review" size="sm">
        <p className="text-neutral-300 text-sm mb-6">
          Are you sure you want to delete this review? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>

      {/* Edit modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Review">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-neutral-300 mb-2 block">Rating</label>
            <div className="flex gap-1">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
                <button
                  key={v}
                  onClick={() => setEditRating(v)}
                  aria-label={`${v} stars`}
                  className={clsx(
                    'w-7 h-7 rounded text-xs font-bold transition-colors',
                    editRating >= v ? 'bg-brand-500 text-surface-950' : 'bg-surface-700 text-neutral-400',
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="edit-review-body" className="text-sm font-medium text-neutral-300 mb-2 block">
              Review ({editBody.length}/2000)
            </label>
            <textarea
              id="edit-review-body"
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              rows={5}
              maxLength={2000}
              className="w-full bg-surface-700 border border-surface-600 rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
            {editBody.trim().length < 20 && (
              <p className="text-xs text-error mt-1">Minimum 20 characters required</p>
            )}
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={handleEdit}
              disabled={editBody.trim().length < 20}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

function StarMini({ rating }) {
  return (
    <div className="flex items-center gap-1">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <span className="text-xs font-semibold text-brand-400">{rating}/10</span>
    </div>
  )
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  )
}
