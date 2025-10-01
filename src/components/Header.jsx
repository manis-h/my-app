import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiRefreshCw } from 'react-icons/fi';

const Header = () => {
    const [healthy, setHealthy] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkHealth = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://192.168.1.136:8000/health');
            console.log({res})
            setHealthy(res.data.status === 'healthy');
        } catch (error) {
            setHealthy(false);
        }
        setLoading(false);
    };

    useEffect(() => {
        checkHealth();
    }, []);

    return (
        <header className="flex items-center p-4 bg-gray-100">
            <h1 className="mr-4 text-xl font-bold">My Server</h1>
            <span
                className={`inline-block w-4 h-4 rounded-full mr-2 ${
                    healthy === null
                        ? 'bg-gray-400'
                        : healthy
                        ? 'bg-green-500'
                        : 'bg-red-500'
                }`}
            ></span>
            <span className="text-sm mr-4">
                {healthy === null ? 'Checking...' : healthy ? 'Healthy' : 'Unhealthy'}
            </span>
            <button
                onClick={checkHealth}
                disabled={loading}
                className="p-2 rounded hover:bg-gray-200 transition"
                aria-label="Refresh health status"
            >
                <FiRefreshCw
                    className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`}
                />
            </button>
        </header>
    );
};

export default Header;
