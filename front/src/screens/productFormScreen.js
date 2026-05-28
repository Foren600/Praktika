import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function ProductFormScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState(0);
  const [countInStock, setCountInStock] = useState(0);
  const [rating, setRating] = useState(0);
  const [numReviews, setNumReviews] = useState(0);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditMode) {
      return;
    }
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5000/api/products/id/${id}`);
        setName(data.name || '');
        setImage(data.image || '');
        setBrand(data.brand || '');
        setCategory(data.category || '');
        setPrice(data.price || 0);
        setCountInStock(data.countInStock || 0);
        setRating(data.rating || 0);
        setNumReviews(data.numReviews || 0);
        setDescription(data.description || '');
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, isEditMode]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        name,
        image,
        brand,
        category,
        price: Number(price),
        countInStock: Number(countInStock),
        rating: Number(rating),
        numReviews: Number(numReviews),
        description,
      };
      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/products/id/${id}`, payload);
      } else {
        await axios.post('http://localhost:5000/api/products', payload);
      }
      setLoading(false);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>{isEditMode ? 'Edit Product' : 'Create Product'}</h1>
      <form onSubmit={submitHandler} className="product-form">
        {loading && <p>Saving...</p>}
        {error && <p className="error-text">{error}</p>}

        <div className="form-group">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Image URL</label>
          <input value={image} onChange={(e) => setImage(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Brand</label>
          <input value={brand} onChange={(e) => setBrand(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input value={category} onChange={(e) => setCategory(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Count In Stock</label>
          <input type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Rating</label>
          <input type="number" value={rating} onChange={(e) => setRating(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Number of Reviews</label>
          <input type="number" value={numReviews} onChange={(e) => setNumReviews(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>

        <button type="submit" className="btn btn-primary">
          {isEditMode ? 'Update Product' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}

export default ProductFormScreen;
