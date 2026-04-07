import React from 'react';
import Product from './Product';
import './Home.css'

function Home(){

return(
<div className='home'>
    <div className="home__container">
<img
  className="home__image"
  src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1500&auto=format&fit=crop"
  alt=""
/>
<div className="home__row">
    <Product
    title="The Lean StartUp" 
    image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
    price={19.99} 
    rating={5}
    />
   

    <Product
  id="12321341"
  title="Apple AirPods Pro (2nd Generation)"
  price={249.99}
  rating={5}
  image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
/>

</div>

<div className="home__row">
    <Product
  id="49538094"
  title="Samsung 55-inch 4K Smart TV"
  price={599.99}
  rating={4}
 image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
/>

  <Product
  id="4903850"
  title="Macbook Air (16GB RAM, 512GB SSD)"
  price={899.99}
  rating={4}
  image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
/>

  <Product
  id="23445930"
  title="Sony WH-1000XM5 Noise Cancelling Headphones"
  price={349.99}
  rating={5}
  image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
/>
</div>

<div className="home__row">
   <Product
  id="3254354345"
  title="Amazon Echo Dot (5th Gen) Smart Speaker"
  price={49.99}
  rating={4}
  image="https://dummyimage.com/300x200/cccccc/000000&text=Product"
/>
    
</div>
    </div>
    
</div>)
}

export default Home;
