import React from 'react'
import AdminSideBar from '../components/AdminSideBar'

const AdminUsers = () => {
    return (
        <div className="min-h-screen flex">
            <AdminSideBar />

            <div className="p-6 text-white flex-grow">
                <h1 className="text-3xl font-bold mb-6">Manage Users</h1>
                
                <div className="glass p-8 w-full overflow-x-auto">
                    <table className="w-full text-left text-gray-200 border-collapse">
                        <thead>
                            <tr>
                                <th className="pb-3 pe-10">Username</th>
                                <th className="pb-3 pe-15">Email</th>
                                <th className="pb-3 pe-10">Role</th>
                                <th className="pb-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-gray-600">
                                <td className="py-2">@arjun_k</td>
                                <td className="py-2">arjun@mail.com</td>
                                <td className="py-2">User</td>
                                <td className="py-2">
                                    <button className="bg-yellow-500 px-3 py-1 rounded mr-2">Edit</button>
                                    <button className="bg-red-600 px-3 py-1 rounded">Delete</button>
                                </td>
                            </tr>
                            <tr className="border-t border-gray-600">
                                <td className="py-2">@meera_01</td>
                                <td className="py-2">meera@mail.com</td>
                                <td className="py-2">User</td>
                                <td className="py-2">
                                    <button className="bg-yellow-500 px-3 py-1 rounded mr-2">Edit</button>
                                    <button className="bg-red-600 px-3 py-1 rounded">Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminUsers
