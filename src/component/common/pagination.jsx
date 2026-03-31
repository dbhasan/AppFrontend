import { Pagination } from "react-bootstrap";

const Paginate = ({ page, setPage, data }) => {
  const lastPage = data?.last_page || 1;
  const maxPagesToShow = 10;

  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, page - Math.floor(maxPagesToShow / 2));
    let end = start + maxPagesToShow - 1;

    if (end > lastPage) {
      end = lastPage;
      start = Math.max(1, end - maxPagesToShow + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (start > 1) {
      pages.unshift("left-ellipsis");
      pages.unshift(1); // always show first page
    }

    if (end < lastPage) {
      pages.push("right-ellipsis");
      pages.push(lastPage); // always show last page
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <Pagination>
      <Pagination.Prev
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        disabled={page === 1}
      />

      {pages.map((p, idx) =>
        p === "left-ellipsis" || p === "right-ellipsis" ? (
          <Pagination.Ellipsis key={p + idx} disabled />
        ) : (
          <Pagination.Item
            key={p}
            active={p === page}
            onClick={() => setPage(p)}
          >
            {p}
          </Pagination.Item>
        )
      )}

      <Pagination.Next
        onClick={() => setPage((prev) => Math.min(prev + 1, lastPage))}
        disabled={page === lastPage}
      />
    </Pagination>
  );
};

export default Paginate;
