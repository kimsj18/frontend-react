"use client";

import { useState } from "react";

export default function usePagination(props) {
  const [startPage, setStartPage] = useState(1);

  const onClickPage = (event) => {
    props.refetch({ page: Number(event.target.id) });
  };

  const onClickPrevPage = () => {
    if (startPage === 1) return; //early-exit 맞으면 종료

    setStartPage(startPage - 10);
    props.refetch({ page: startPage - 10 });
  };

  const onclickNextPage = () => {
    // if(startPage + 10 > lastPage) return

    if (startPage + 10 <= props.lastPage) {
      setStartPage(startPage + 10);
      props.refetch({ page: startPage + 10 });
    }
  };

  const onClickLastPage = () => {};

  return {
    startPage,
    onClickPage,
    onClickPrevPage,
    onclickNextPage,
  };
}
