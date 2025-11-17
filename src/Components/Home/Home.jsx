import CommonHeading from '../CommonHeading/CommonHeading';
import './Home.css'
const Home = () => {
  return (
    <div>
      {/* hero section start */}
      <div>
        <img className="heroimg" src="https://plus.unsplash.com/premium_photo-1720287601920-ee8c503af775?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29kaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600" alt="image1" />
      </div>

      {/* hero section end */}

      {/* card section start */}
      <CommonHeading name="ACC Fullstack Techonologies" />
      <div className='cardSec flex'>

        {/* card 1 start */}
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className="cimg rounded-t-lg" src="https://tse1.mm.bing.net/th/id/OIP.bQ5GwcbK6xxkI9lHI3I24wHaEK?pid=Api&P=0&h=180" alt='image1' />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">JAVA</h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">A robust, object-oriented programming language used for backend development. Powers enterprise applications, Android apps, and large-scale systems.</p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* card 1 end */}

        {/* card 2 start */}
        <div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className="cimg rounded-t-lg" src="https://media.licdn.com/dms/image/v2/C4E12AQEBVCR2SpRr9g/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1625909824541?e=2147483647&v=beta&t=iICaga7TwG_PTWwKx1Cqqn_Nt8xHQmgdRsvmx2JIBoI" alt='image2' />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">REACT</h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">A JavaScript library for building fast, interactive user interfaces. Uses components and virtual DOM for efficient rendering.</p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* card 2 end */}

        {/* card 3 start */}
        <div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className="cimg rounded-t-lg" src="https://cdn.intuji.com/2023/10/MySQL.png" alt='image3' />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">MYSQL</h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">A widely used open-source relational database management system. Known for reliability, scalability, and strong SQL query support.</p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* card 3 end */}


      </div>
      {/* card section end */}

      {/* information section start */}
      <div className='info'>
        <div>
         <center>
           <h1 className='text-2xl font-bold text-blue-950'>Java Fullstack Development</h1>
         </center>
        </div><br />
        <div>
          <p>Develop Dynamic Web Applications with Java. Master Java programming, Angular for responsive front-end web development, and Spring and Spring Boot for robust back-end systems, culminating in a comprehensive skillset to build, integrate, and deploy cloud-ready web applications. On the front end, they use HTML, CSS, and JavaScript along with frameworks like React or Angular to create responsive and interactive user interfaces. On the back end, they work with Java, primarily through Spring Boot, Spring MVC, and Hibernate/JPA to develop robust APIs and handle database operations with systems like MySQL or MongoDB.</p>
        </div>
      </div>
      {/* information section end */}

    </div>
  )
}
export default Home;