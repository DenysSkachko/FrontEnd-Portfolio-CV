import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { usePaginationStore } from '../store/usePaginationStore'

const Pagination = () => {
  const currentPage = usePaginationStore((s) => s.currentPage)
  const totalPages = usePaginationStore((s) => s.totalPages())

  const nextPage = usePaginationStore((s) => s.nextPage)
  const prevPage = usePaginationStore((s) => s.prevPage)

  return (
    <div className="flex w-full items-end justify-end gap-2">
      <button
        onClick={prevPage}
        disabled={currentPage === 1}
        className="flex-1 px-6 py-2 bg-dark flex justify-center items-center text-light rounded disabled:opacity-50"
      >
        <FaArrowLeft />
      </button>

      <button
        onClick={nextPage}
        disabled={currentPage === totalPages}
        className="flex-1 px-6 py-2 bg-dark flex justify-center items-center text-light rounded disabled:opacity-50"
      >
        <FaArrowRight />
      </button>
    </div>
  )
}

export default Pagination
