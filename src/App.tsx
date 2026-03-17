import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addData, deleteData, editData, getData, type IData } from './reducers/todoAsync/todoAsync'
import { Button, Input, Modal, Select } from 'antd'
import { useFormik } from 'formik'

const { Option } = Select

const App = () => {
  const [idx, setIdx] = useState<string | null>(null)

  const { data } = useSelector((state: any) => state.counter)
  const dispatch = useDispatch<any>()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isModalOpenE, setIsModalOpenE] = useState(false)

  useEffect(() => {
    dispatch(getData())
  }, [dispatch])

  const handleCancel = () => {
    setIsModalOpen(false)
    setIdx(null)
  }

  const handleCancelE = () => {
    setIsModalOpenE(false)
    setIdx(null)
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      age: "",
      country: "",
      contact: ""
    },
    onSubmit: (value) => {
      if (idx == null) {
        dispatch(addData({
          ...value,
          id: Date.now().toString(),
          status: false
        }))
        handleCancel()
      } else {
        dispatch(editData({
          ...value,
          id: idx,
          status: false
        }))
        handleCancelE()
      }
      formik.resetForm()
    }
  })

  function handleUser(user: IData) {
    formik.setFieldValue("name", user.name)
    formik.setFieldValue("age", user.age)
    formik.setFieldValue("country", user.country)
    formik.setFieldValue("contact", user.contact)
    setIdx(user.id)
  }

  return (
  <div className="p-10 bg-gray-100 min-h-screen">
    
    {/* HEADER */}
    <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">User Management</h1>

      <div className="flex gap-4">
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          + Add User
        </Button>

        <Input
          style={{ width: "200px" }}
          placeholder="Search..."
          onChange={(e) => dispatch(getData(e.target.value))}
        />

        <Select
          style={{ width: "140px" }}
          defaultValue=""
          onChange={(e) => dispatch(getData(e))}
        >
          <Option value="">All</Option>
          <Option value="active">Active</Option>
          <Option value="inactive">Inactive</Option>
        </Select>
      </div>
    </div>

    {/* TABLE */}
    <div className="bg-white rounded-2xl shadow-md p-5">
      <table className="w-full text-center">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Name</th>
            <th>Age</th>
            <th>Country</th>
            <th>Contact</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((user: IData) => (
            <tr key={user.id} className="border-b hover:bg-gray-50">
              <td className="p-3 font-medium">{user.name}</td>
              <td>{user.age}</td>
              <td>{user.country}</td>
              <td>{user.contact}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    user.status ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {user.status ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="flex justify-center gap-2 py-2">
                <Button
                  danger
                  onClick={() => dispatch(deleteData(user.id))}
                >
                  Delete
                </Button>

                <Button
                  type="default"
                  onClick={() => {
                    setIsModalOpenE(true)
                    handleUser(user)
                  }}
                >
                  Edit
                </Button>

                <input
                  type="checkbox"
                  checked={user.status}
                  onChange={() =>
                    dispatch(editData({ ...user, status: !user.status }))
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ADD MODAL */}
    <Modal
      title="Add User"
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
    >
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
        <Input name="name" onChange={formik.handleChange} placeholder="Name" />
        <Input name="age" onChange={formik.handleChange} placeholder="Age" />
        <Input name="country" onChange={formik.handleChange} placeholder="Country" />
        <Input name="contact" onChange={formik.handleChange} placeholder="Contact" />

        <Button type="primary" htmlType="submit">
          Save
        </Button>
      </form>
    </Modal>

    {/* EDIT MODAL */}
    <Modal
      title="Edit User"
      open={isModalOpenE}
      onCancel={handleCancelE}
      footer={null}
    >
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
        <Input name="name" value={formik.values.name} onChange={formik.handleChange} />
        <Input name="age" value={formik.values.age} onChange={formik.handleChange} />
        <Input name="country" value={formik.values.country} onChange={formik.handleChange} />
        <Input name="contact" value={formik.values.contact} onChange={formik.handleChange} />

        <Button type="primary" htmlType="submit">
          Update
        </Button>
      </form>
    </Modal>
  </div>
)
}

export default App
