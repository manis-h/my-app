"use client"
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import List from './list/page';
import Header from '@/components/Header';

const ProgressBar = ({ progress, status }) => {
  const statusColors = {
    idle: 'bg-gray-400',
    pending: 'bg-blue-500',
    success: 'bg-green-500',
    error: 'bg-red-500',
  };

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
      <div 
        className={`h-2.5 rounded-full transition-all duration-500 ${statusColors[status]}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

const FileUploader = () => {
  const [selectedFiles, setSelectedFiles] = useState([]); 
  const { getRootProps, getInputProps, acceptedFiles } = useDropzone();

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      const newFiles = acceptedFiles.map(file => ({
        file,
        progress: 0,
        status: 'idle',
      }));
      setSelectedFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  }, [acceptedFiles]);

  const handleUpload = async (fileToUpload) => {
    const formData = new FormData();
    formData.append('files', fileToUpload.file);

    try {
      setSelectedFiles(prevFiles =>
        prevFiles.map(f => f.file === fileToUpload.file ? { ...f, status: 'pending' } : f)
      );

      await axios.post('http://192.168.1.136:8000/upload', formData, {
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setSelectedFiles(prevFiles =>
            prevFiles.map(f => f.file === fileToUpload.file ? { ...f, progress: percentCompleted } : f)
          );
        },
      });

      setSelectedFiles(prevFiles =>
        prevFiles.map(f => f.file === fileToUpload.file ? { ...f, status: 'success' } : f)
      );
    } catch (error) {
      console.error('Upload error:', error);
      setSelectedFiles(prevFiles =>
        prevFiles.map(f => f.file === fileToUpload.file ? { ...f, status: 'error' } : f)
      );
    }
  };
  
  const handleRemove = (fileToRemove) => {
    setSelectedFiles(prevFiles => prevFiles.filter(f => f.file !== fileToRemove));
  };
  

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg">
     <Header/>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">File Uploader</h2>

      <div 
        {...getRootProps({ className: 'p-6 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer transition-colors duration-300 hover:border-gray-400' })}
      >
        <input {...getInputProps()} />
        <p className="text-gray-500">Drag 'n' drop some files here, or click to select files</p>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-6 space-y-4">
          <h3 className="text-xl font-semibold text-gray-700">Selected Files</h3>
          {selectedFiles.map((fileData, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-md shadow-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate">{fileData.file.name}</p>
                <div className="mt-2">
                  <ProgressBar progress={fileData.progress} status={fileData.status} />
                </div>
              </div>
              
              <div className="flex-shrink-0 ml-4 space-x-2">
                {fileData.status === 'idle' && (
                  <button
                    onClick={() => handleUpload(fileData)}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Upload
                  </button>
                )}
                {fileData.status === 'pending' && (
                  <span className="px-4 py-2 text-sm text-gray-500">Uploading...</span>
                )}
                {fileData.status === 'success' && (
                  <span className="px-4 py-2 text-sm font-medium text-green-600">Complete</span>
                )}
                {fileData.status === 'error' && (
                  <span className="px-4 py-2 text-sm font-medium text-red-600">Failed</span>
                )}
                <button
                  onClick={() => handleRemove(fileData.file)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
                >
                 Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <List/>
    </div>
  );
};

export default FileUploader;
