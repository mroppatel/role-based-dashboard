import React, { useState } from "react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../../api/productsApi";
import Table from "../../components/Table";
import Modal from "../../components/Modal";
import ProductForm from "./ProductForm";
import { useSelector } from "react-redux";

export default function ProductsList() {
  const user = useSelector((s) => s.auth.user);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isFetching } = useGetProductsQuery({ page, limit: 10, search });
  const [deleteProduct] = useDeleteProductMutation();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Price", accessor: "price" },
    { header: "Stock", accessor: "stock" },
  ];

  const actions = (row) => (
    <div className="space-x-2">
      {user?.role === "admin" && (
        <button
          onClick={() => {
            setEdit(row);
            setModalOpen(true);
          }}
          className="px-2 py-1 bg-yellow-500 text-white rounded"
        >
          Edit
        </button>
      )}
      {user?.role === "admin" && (
        <button
          onClick={async () => {
            if (confirm("Do you want to delete Product ?")) await deleteProduct(row.id);
          }}
          className="px-2 py-1 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      )}
    </div>
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1); // reset to first page
  };


  return (
    <div className="min-h-screen flex">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Header setOpen={setSidebarOpen} />
        <main className="p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <input
                placeholder="Search"
                value={search}
                onChange={handleSearchChange}
                className="dark:bg-slate-800 p-2 border rounded"
              />
            </div>
            {user?.role === "admin" && (
              <div>
                <button
                  onClick={() => {
                    setEdit(null);
                    setModalOpen(true);
                  }}
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  Create Product
                </button>
              </div>
            )}
          </div>
          <div className="bg-white dark:bg-slate-800 rounded shadow p-2">
            <Table
              columns={columns}
              data={data?.data || []}
              actions={actions}
            />
            <div className="flex justify-between items-center mt-2">
              <div>
                Showing {data?.data?.length || 0} of {data?.meta?.total || 0}
              </div>
              <div className="space-x-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-2 py-1 border rounded"
                >
                  Prev
                </button>
                <span>Page {page}</span>
                <button
                  disabled={page * 10 >= (data?.meta?.total || 0)}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-2 py-1 border rounded"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={edit ? "Edit Product" : "Create Product"}
      >
        <ProductForm
          initial={edit}
          onCancel={() => setModalOpen(false)}
          onCreate={async (vals) => {
            await createProduct(vals);
            setModalOpen(false);
          }}
          onUpdate={async (id, vals) => {
            await updateProduct({ id, ...vals });
            setModalOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
