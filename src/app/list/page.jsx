"use client"
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FiRefreshCw } from 'react-icons/fi';
import { IoIosRefresh } from "react-icons/io";
import Swal from 'sweetalert2';

const List = () => {
    const [collection, setCollection] = useState([]);
    const [loading, setLoading] = useState(false);

    const getCollections = async () => {
        setLoading(true);
        try {
            const data = await axios.get("http://192.168.1.136:8000/collections");
            setCollection(data?.data?.collections);
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    };

    const handleItemClick = (item) => {
        alert(`You clicked on: ${item.name || item}`);
    };

    useEffect(() => {
        getCollections();
    }, []);

    const deleteItem = async (collection) => {
        setLoading(true);
        try {
            await axios.delete(`http://192.168.1.136:8000/collections/${collection}`);
            getCollections();
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    };

    const tryDelete = (item) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteItem(item);
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });
    };

    return (
        <div className="p-4">
            <p>Click on Collection to Chat</p>
            <h2 className="text-2xl font-bold mb-4">Collection List</h2>
            <h1 className='text-2xl p-7 text-green-600 cursor-pointer' onClick={getCollections}>
<FiRefreshCw
                    className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`}
                />            </h1>
            {loading ? (
                <div className="text-center py-8 text-lg text-gray-500">Loading...</div>
            ) : (
                <ul className="bg-white rounded-lg shadow-lg divide-y divide-gray-200">
                    {collection.map((item, index) => (
                        <li
                            key={index}
                            className="p-12 cursor-pointer hover:bg-gray-100 transition duration-150 ease-in-out h-5"
                        >
                            <Link href={`/chat/${item}`}>
                                <span
                                    onClick={() => handleItemClick(item)}
                                >
                                    {item}
                                </span>
                            </Link>
                            <span className='float-right'>
                                <button
                                    onClick={() => { tryDelete(item); }}
                                    type="button"
                                    className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                                    disabled={loading}
                                >
                                    Delete
                                </button>
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default List;
