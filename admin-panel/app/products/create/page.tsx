'use client';

import ClientLayout from '../../client-layout';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useCallback, useEffect, useState } from 'react';
import Cropper from 'react-easy-crop';
import axios from 'axios';
import { getAdminToken } from '@/lib/auth';

export default function CreateProductPage() {
  const { register, handleSubmit, formState: { isSubmitting }, setValue, watch } = useForm();
  const router = useRouter();
  const [imageSrc, setImageSrc] = useState<string>('');
  const [croppedImage, setCroppedImage] = useState<string>('');
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const selectedCategoryId = watch('categoryId');
  const selectedCategory = categories.find((c) => c.id === Number(selectedCategoryId));

  const onCropComplete = useCallback((_: any, croppedAreaPixelsVal: any) => {
    setCroppedAreaPixels(croppedAreaPixelsVal);
  }, []);

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = (e) => reject(e);
      image.src = url;
    });

  const getCroppedImg = async (imageSrcVal: string, pixelCrop: any): Promise<string> => {
    const image = await createImage(imageSrcVal);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    const maxSize = Math.max(pixelCrop.width, pixelCrop.height);
    canvas.width = maxSize;
    canvas.height = maxSize;
    ctx.drawImage(
      image,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      maxSize,
      maxSize
    );
    return canvas.toDataURL('image/jpeg');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      setImageSrc(reader.result as string);
      setCroppedImage('');
    });
    reader.readAsDataURL(file);
  };

  const applyCrop = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    const result = await getCroppedImg(imageSrc, croppedAreaPixels);
    setCroppedImage(result);
  };

  const onSubmit = async (data: any) => {
    try {
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const token = getAdminToken();
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      const payload = {
        name: data.name || '',
        description: data.description || '',
        ingredients: data.ingredients || '',
        howToEat: data.howToEat || '',
        image: croppedImage || imageSrc || '',
        categoryId: Number(data.categoryId) || undefined,
        subcategory: data.subcategory || '',
      };
      const res = await api.post('/products', payload);
      if (res.data?.product) {
        toast.success('Product created');
        router.push('/products');
      } else {
        toast.error('Failed to create product');
      }
    } catch {
      toast.error('Failed to create product');
    }
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add Product</h1>
            <p className="mt-1 text-sm text-gray-500">Create a new product for your catalog.</p>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input id="name" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('name', { required: true })} />
                </div>
                <div>
                  <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">Category</label>
                  <select id="categoryId" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('categoryId', { required: true })}>
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="subcategory" className="block text-sm font-medium text-gray-700">Subcategory</label>
                  {selectedCategory?.subcategories?.length ? (
                    <select id="subcategory" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('subcategory')}>
                      {selectedCategory.subcategories.map((s: string, idx: number) => (
                        <option key={`${selectedCategory.id}-${idx}`} value={s}>{s}</option>
                      ))}
                    </select>
                  ) : (
                    <input id="subcategory" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter subcategory" {...register('subcategory')} />
                  )}
                </div>
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea id="description" rows={3} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('description')} />
              </div>
              <div>
                <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700">Ingredients</label>
                <textarea id="ingredients" rows={3} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('ingredients')} />
              </div>
              <div>
                <label htmlFor="howToEat" className="block text-sm font-medium text-gray-700">How To Eat</label>
                <textarea id="howToEat" rows={3} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" {...register('howToEat')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Product Image</label>
                <input type="file" accept="image/*" onChange={handleFileChange} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none" />
                {imageSrc && (
                  <div className="mt-4">
                    <div className="relative w-full h-64 bg-gray-100 rounded-md overflow-hidden">
                      <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropComplete}
                      />
                    </div>
                    <div className="flex items-center space-x-4 mt-3">
                      <input type="range" min={1} max={3} step={0.1} value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} className="w-48" />
                      <button type="button" onClick={applyCrop} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Apply Crop</button>
                    </div>
                  </div>
                )}
                {croppedImage && (
                  <div className="mt-4">
                    <img src={croppedImage} alt="Cropped" className="h-32 w-32 rounded-md object-cover border" />
                  </div>
                )}
              </div>
              
              <div className="flex justify-end space-x-3">
                <button type="button" onClick={() => router.push('/products')} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
                  {isSubmitting ? 'Saving...' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
        const token = getAdminToken();
        const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
        const res = await api.get('/categories');
        setCategories(res.data?.categories || []);
      } catch {
        setCategories([]);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory && selectedCategory.subcategories?.length) {
      setValue('subcategory', selectedCategory.subcategories[0]);
    } else {
      setValue('subcategory', '');
    }
  }, [selectedCategoryId]);
