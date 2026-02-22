const express =require('express')
const { MongoClient, ServerApiVersion } = require('mongodb');

const app =express()
const port = 5000
const cors =require('cors')
app.use(cors(),express.json())
app.get('/',(req,res)=>{
    res.send('Hello from Creative Server')
})
const allcourse=[
    {
        id:'01',
        title:"Professional Graphic Design",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:'60',
            project: 32
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1765715961.jpg',
        mainVideo:'https://www.youtube.com/watch?v=3ktqK2HDikc',
        details:'Considering the growing demand for visual content, marketers are promoting their products through graphical ideas nowadays. The increasing need for graphic designers has unlocked many opportunities for the people who prefer working independently. A study shows, all the companies prioritize their visual acceptance, even a small company spends up to 500 dollars to create a perfect logo. If you are passionate about making designs, this updated Graphic Design course is for you.',

        overview: 'Our updated curriculum, along with the project-based work, prepares you to be a Professional Graphic Designer. The course module covers a wide range of topics, through which you learn how to use digital tools to create unique designs. Using Adobe Photoshop or Adobe Illustrator, you will be able to design a variety of things including banners, t-shirts, products, etc during the course. The lab facilities that we provide make you competent to perform better in the global marketplace. So, if you are interested to explore the field of innovative designs, enroll in this course now. ',
        thumbnail:'https://img.youtube.com/vi/bHjna2tdfw0/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=bHjna2tdfw0'
    },
    {
        id:'02',
        title:"Motion Graphics",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 20
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1765716551.jpg',
        mainVideo:'https://www.youtube.com/watch?v=qDLdnusGgTg',
        details:'Motion graphics bring stunning visuals to life using movements . A report by MIT shows, human brain takes a brief moment, only 13 milliseconds to process visual content. As a result, many companies are using motion graphics to engage the audience with ideas. If you have the basic knowledge on making intro or broadcasting videos, this course is for you.',

        overview: 'Using Motion Graphics, you can make content more interesting by adding movement to the objects. We have designed our courses from the basics to gradually improve your competence to an advanced level. You will learn 2D and 3D Motion Graphics along with Video Editing, applying the skills you can earn by making social media ads or commercial videos. To work with video editing tools, you need a computer with a specific configuration. If you don'  ,
        thumbnail:'https://img.youtube.com/vi/hByS6Gpv6yU/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=hByS6Gpv6yU'
    },
    {
        id:'03',
        title:"UX/UI Design",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 19
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1765263522.jpg',
        mainVideo:'https://www.youtube.com/watch?v=qnrVJ_d_nkQ',
        details:'UX Design has become one of the top high demand jobs in the tech world. Companies are prioritizing on hiring skilled designers as it plays a crucial role in ensuring user friendly websites. A study shows, almost 77% of online business fail to survive in the competitive global market due to complex interface design. UX designers ensure the efficacy of the website, making it easily accessible to the users. If you like to work with graphical elements, this course is for you.',

        overview: 'UX designers do a number of things, from figuring out problems to finding the solution, they have a great impact on the overall appearance of a website. As a result, most companies are searching for skilled designers to create user-friendly websites. The course starts with the basics of sketching, where you will learn the process of designing apps or websites using flowcharts. You will also learn to use AdobeXD and Figma softwares. Completing all the projects, you can make your own portfolio showing the practical skills to stand out in the job market. '  ,
        thumbnail:'https://img.youtube.com/vi/CQwybdmkmI8/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=CQwybdmkmI8'
    },
    {
        id:'04',
        title:"Digital Image Editing",
        courseFee:20000,
        duration:{
            durationn:'2.5 Month',
            lecture:20,
            project: 16
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1682738408.jpg',
        mainVideo:'https://www.youtube.com/watch?v=4TpP0Ve9FcM',
        details:'Image editing is the process of making adjustments to photos using different tools. Photos edited in an artistic way create visual appeal and long-lasting impression to the viewers. Thats why different sectors including e-commerce platforms, fashion industry, publishing houses prefer a skilled editor who represents their brand values through better images. If you want to earn by photo editing, enroll in this course now.',

        overview: 'The course starts with the basics of Image Editing and gradually advances to Image Retouching, Layers Palette, and many tool-based classes. Upon course completion, the certificate you receive will be a great addition to your cv. Completion of the course opens a number of job opportunities, from photography to e-commerce platforms, you will be able to find work that suits your interest.  '  ,
        thumbnail:'https://img.youtube.com/vi/4TpP0Ve9FcM/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=4TpP0Ve9FcM'
    },
    {
        id:'05',
        title:"Adobe Photoshop",
        courseFee:20000,
        duration:{
            durationn:'2.Month',
            lecture:14,
            project: 8
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1662639286.jpg',
        mainVideo:'https://www.youtube.com/watch?v=RnhVuLoH0JU',
        details:'Adobe Photoshop is a popular photo editing software that provides high quality editing features. It can be a one stop solution for all of your editing problems. Nowadays most of the companies rely on editors to customize their photos. Enroll now if you want to become a professional photo editor.',

        overview: 'TYou need to know the details of Adobe Photoshop if you want to be a professional photo editor. Our course includes every feature of this software, from image resize to advanced web template, to gradually develop your skills. In addition, you will have practical skills that you can use to design banners, posters, flyers and many more. Our mentors will guide you to learn shortcut techniques of this software to deliver your best outcome in the shortest possible time.  '  ,
        thumbnail:'https://img.youtube.com/vi/RnhVuLoH0JU/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=RnhVuLoH0JU'
    },
    {
        id:'06',
        title:"Adobe Illustrator",
        courseFee:16000,
        duration:{
            durationn:'2.5 Month',
            lecture:20,
            project: 18
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1663052023.jpg',
        mainVideo:'https://www.youtube.com/watch?v=Phq-XuEjsAI',
        details:'Adobe Illustrator is the go-to software for any graphic design project, from beginners to professionals. You can use it to make a wide range of things, such as graphics and web design, motion graphics, print, video production, and a lot of things for various platforms. So, dont waste time and enroll in our Comprehensive Adobe Illustrator Course if you want to be a Professional Illustrator.',

        overview: 'Our Comprehensive Course has been designed with all the features of Adobe Illustrator, where you will learn to create visuals using different tools. You will receive guidelines to use the pen tool, stroke, transformation, blending and advanced colors to produce excellent art. In addition, you will understand typography and material design for marketing. The projects in the course will be an extra addition to sport your practical knowledge in job markets. '  ,
        thumbnail:'https://www.creativeitinstitute.com/images/success_story/success_story1662632899.png',
        successVideo:'https://www.youtube.com/watch?v=Phq-XuEjsAI'
    },
    {
        id:'07',
        title:"Digital Product Design",
        courseFee:25000,
        duration:{
            durationn:'3 Month',
            lecture:24,
            project: 7
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1710226869.jpg',
        mainVideo:'https://www.youtube.com/watch?v=ma0nAL8FdeM',
        details:'Product design, also known as UX design is crucial for any marketing procedure to bring the desired outcome. The growth potential of this sector is skyrocketing with time, making it a great choice for career enthusiasts. Whether you want a freelancing opportunity or a traditional job, product design has it all to offer you with an average salary of $101k per year (Source: Glassdoor). As lucrative as it sounds, earning comes with skills you can gain with our professional product design course.',

        overview: 'A designer blends his artistic knowledge with technical expertise to create products that serve the customer’s needs. From designing to task execution, every step of product designing needs problem-solving capacity and attention to detail. '  ,
        thumbnail:'https://img.youtube.com/vi/YN5IOUmAN-8/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=YN5IOUmAN-8'
    },
    {
        id:'08',
        title:"Diploma in Graphics & Animation",
        courseFee:100000,
        duration:{
            durationn:'12 Month',
            lecture:96,
            project: 50
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1765784643.jpg',
        mainVideo:'https://www.youtube.com/watch?v=jxGmBIJEbOM',
        details:'Graphic design has the immense power to engage audience with visual content, hence it has become a great tool for businesses to deliver their message to the customers. Adding some motion to the graphical element can make any design more lively by elevating the overall appearance. According to the US Bureau of Labor Statistics, this field is expected to grow by 4% with an annual average salary of $64,700. Mastering the art of graphic design along with motion graphics, you can easily break through into the creative industry. Enroll now to take the first step toward a successful career.',

        overview: 'This diploma course will be conducted using two separate modules that cover topics from basics to advanced level. The graphic design program contains a wide range of topics, through which you will learn how to use digital tools to create unique designs. Using Adobe Photoshop and Adobe Illustrator, you will be able to design a variety of things including banners, t-shirts, products, etc during the course. In motion graphics, you will gain knowledge of 2D and 3D Motion art along with Video Editing techniques. You will also learn to create appealing social media ads and TVC mastering motion graphics. All the classes are backed by practical projects and lab facilities to make you more competent to face any challenges in the global marketplace.'  ,
        thumbnail:'https://img.youtube.com/vi/7wES3P1uJi8/maxresdefault.jpg',
        successVideo:'https://www.youtube.com/watch?v=7wES3P1uJi8'
    },
    {
        id:'09',
        title:"MERN Stack Development",
        courseFee:95000,
        duration:{
            durationn:'12 Month',
            lecture:96,
            project: 20
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1740808396.jpg',
        mainVideo:'https://www.youtube.com/watch?v=OmpbWWE9pO8',
        details:'MERN Stack is a combination of four different technologies that is used to develop a website in an efficient manner. In this course, you can gain your expertise in three areas- Web Development, Web Design and App Development. Most of the companies nowadays are using the MERN Stack Programme for its easily customizable, cost-effective features. Enroll in this course to develop your skills in this field.',

        overview: 'A full-stack developer has expertise in several areas- project planning, front end, back end and software code development are some of the skills that you will acquire in this course. Completing all the topics and project works, you can be eligible for several positions including web designer, web developer, app developer and MERN Stack developer. In addition, you will have an in-depth understanding of the concepts, coding process and database needed to develop websites. '  ,
        thumbnail:'https://img.youtube.com/vi/VlP5NRxaPFw/maxresdefault.jpg',
        successVideo:'https://www.creativeitinstitute.com/courses/mern-stack-development'
    },
    {
        id:'10',
        title:"App Development With Kotlin",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 10
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1742885247.jpg',
        mainVideo:'https://youtu.be/JbdDSTmI6K8',
        details:'How would you feel if you start using an app developed by yourself? It sounds more interesting in reality, where you combine the programming language and frameworks to have an excellent outcome. A study shows, the demand for app developers is having an upward trend, which might increase by 24% by 2026. New apps are replacing the old ones with improved features and qualities. If you want to develop such a unique app, this course is for you.',

        overview: 'App Development is the process of creating applications for mobile users. Android App Development is one of the high-demand jobs that you can get in the upcoming years. Our course module includes a vast range of topics, from primary to advanced, to gradually develop your competence. At the end of the course, you will be able to make your own portfolio which can be a great addition to your cv.  '  ,
        thumbnail:'https://img.youtube.com/vi/Gfc5drKYodc/maxresdefault.jpg',
        successVideo:'https://youtu.be/Gfc5drKYodc'
    },
    {
        id:'11',
        title:"Python Django",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 3
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1757827118.jpg',
        mainVideo:'https://youtu.be/flrduzsomHE',
        details:'Did you know Instagram, Youtube, and Dropbox were built using Python Djangos flexible features? 76% of developers prefer this high-level web framework with comprehensive code libraries to build sophisticated web apps. Whether you are looking to build your career in Web Development or simply want to enhance your programming skills, this Python Django Course is an excellent starting point. Join us today and unlock the power of Django to build cutting-edge web applications.',

        overview: 'We have designed our course module for beginners and intermediate-level learners who want to gain hands-on experience in developing web applications with Django. This course will equip you with the skills and knowledge necessary to develop robust and scalable web applications using this high-level framework. Our course module includes everything, from coding fundamentals to prototype creation, to gradually increase your competence as a developer. In addition, you learn to use the vast amount of resources that the Django library offers. By the end of the course, you will have a deep understanding of the Django framework and its various components, including models, views, templates, and forms. You will also have the confidence to develop complex web applications with Django, deploy them on cloud platforms, and collaborate with other developers.   '  ,
        thumbnail:'https://img.youtube.com/vi/Xb6rtGkHbeI/maxresdefault.jpg',
        successVideo:'https://youtu.be/Xb6rtGkHbeI'
    },
    {
        id:'12',
        title:"Python Machine Learning",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 5
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1662804460.jpg',
        mainVideo:'https://youtu.be/ffLcoO5O2AI',
        details:'In todays data-driven world, experts with machine learning skills are in high demand. A study shows, during 2022-2029, the machine learning (ML) market size is expected to grow from USD 21.17 billion to USD 209.91 billion, showing a CAGR of 38.8%. Whether youre a data scientist, software developer, or business analyst, our Python Machine Learning Course is for you. Join us on this exciting journey and lets unlock the potential of data together!',

        overview: 'Our course introduces learners to Python for analyzing and modeling data. This course provides essential skills for professionals in data analysis, business intelligence, and artificial intelligence. In addition to Python Programming basics, the course also covers machine learning algorithms like regression, classification, clustering, and neural networks. You will also gain practical experience through hands-on projects involving building predictive models and analyzing large datasets. By the end of the course, you will be able to build machine learning models using Python libraries such as Scikit-learn, Pandas, and NumPy. Additionally, you will be able to apply newly acquired skills to real-world business problems enabling you to make data-driven decisions and unlock valuable insights from large datasets.  '  ,
        thumbnail:'https://img.youtube.com/vi/fF156rfJAcc/maxresdefault.jpg',
        successVideo:'https://youtu.be/fF156rfJAcc'
    },
    {
        id:'13',
        title:"Front-End Development with React",
        courseFee:60000,
        duration:{
            durationn:'8 Month',
            lecture:64,
            project: 10
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1674371266.jpg',
        mainVideo:'https://youtu.be/T3mVhGnlAVI',
        details:'React js is one of the most popular frameworks that you can use to design your website interface. It ensures your convenience by providing you a hassle-free, flexible work experience. In addition, React js is built on an open source platform with an extensive library that simplifies the complex coding. Considering the feasibility, most of the developers prefer using this framework, you can also have your expertise with our advanced Front-End Development Course. Enroll now.',

        overview: 'Our course includes everything to train you to become a skilled front-end developer. The topics are organized from basic to advanced, with practical projects to gradually increase your competence. The course includes a vast range of topics including HTML, CSS, JAVASCRIPT, REACT JS and NEXT JS. You will also learn VS CODE, and Sigma software, and receive guidelines to start working on local markets. '  ,
        thumbnail:'https://img.youtube.com/vi/nzb56hIAh5c/maxresdefault.jpg',
        successVideo:'https://youtu.be/nzb56hIAh5c'
    },
    {
        id:'14',
        title:"Diploma in Full Stack Development",
        courseFee:60000,
        duration:{
            durationn:'14 Month',
            lecture:112,
            project: 12
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1728383943.jpg',
        mainVideo:'https://youtu.be/vFHYWR7dyOI',
        details:'Web development is one of the fastest-growing fields in the age of technology that offers a promising career with competitive salary. According to the US Bureau of Labor Statistics, the average growth rate of this sector from 2022-32 is 16%, much higher than any occupation. A full-stack developer becomes a valuable asset for a company that builds a fully functional website using his front-end and back-end skills. In this diploma course, we have combined both back and front-end development to make you a pro in the IT sector.',

        overview: 'In this comprehensive course, web developers gain an in-depth understanding of the web development process and its life cycle. The front-end portion teaches you to create dynamic web pages with HTML, CSS, react JS, and JavaScript, apply essential programming concepts when designing HTML forms, select an appropriate web hosting service, and publish your web pages. The back end covers the fundamental knowledge of PHP and Laravel to make you an expert at building a wide range of custom web applications. In addition, you learn API functionalities, tools, and procedures. Loaded with practical projects, this course increases your work efficacy exposing you to practical problems so that you can easily break any blocks that come to the professional platforms.'  ,
        thumbnail:'https://img.youtube.com/vi/AieDYWGMfw4/maxresdefault.jpg',
        successVideo:'https://youtu.be/AieDYWGMfw4'
    },
    {
        id:'15',
        title:"Diploma in Full Stack Development",
        courseFee:50000,
        duration:{
            durationn:'6 Month',
            lecture:48,
            project: 12
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1662724358.jpg',
        mainVideo:'https://youtu.be/hYveLPTc3B8',
        details:'Marketing through digital platforms has become a trendy topic in today’s world. Most of the people navigate online before buying any product. As a result, digital marketing has turned into a smart business strategy capable of drawing potential buyers by product promotion. This upwarding trend of online marketing might hit the mark of 786.2 billion dollar by 2026, estimated the global industry analysts. If you are keen to learn about online marketing strategies, or want to expand your business reach, enroll in this course now.',

        overview: 'A skilled digital marketer needs expertise in specific areas. Our course provides all the detailed concepts including keyword research, SEO, competitor analysis, affiliate marketing, social media marketing and e-commerce SEO. Throughout this course, you will learn innovative techniques to engage your target audience in your business activities. '  ,
        thumbnail:'https://img.youtube.com/vi/iXl3_-sDS2Q/maxresdefault.jpg',
        successVideo:'https://youtu.be/iXl3_-sDS2Q'
    },
    {
        id:'16',
        title:"Diploma in Full Stack Development",
        courseFee:25000,
        duration:{
            durationn:'3 Month',
            lecture:24,
            project: 8
        },
        image:'https://www.creativeitinstitute.com/images/course/course_1663052131.jpg',
        mainVideo:'https://youtu.be/ozbX_FnO5MM',
        details:'Searching for an easy source of passive income? Then affiliate marketing can be on your to-do list. Google statistics show, almost 9% of affiliate marketers earn a hefty amount, around 50,000 dollars on a monthly basis. You only need guidelines and effective marketing techniques to excel in this sector. If you prefer a hassle-free, independent way of work, our Complete Affiliate Marketing Course is for you.',

        overview: 'Affiliate marketers gain profits through product sales, where the commission ranges from 5% to 30% depending on the product type and amount of profit. Our program includes smart business strategies which can help you boost sales by figuring out the market trends. You will learn to pick the right product that runs in the market and make the websites to promote them. Our skilled mentors will guide you in this process to become a successful affiliate marketer. We have designed to teach individuals how to effectively promote products and earn commissions as affiliates. The course covers a range of topics, including an Introduction to affiliate marketing, Finding affiliate programs promoting affiliate product tracking and analyzing results Compliance and legal considerations and so on. Overall, we are providing individuals with the knowledge and skills needed to become successful affiliates and earn a steady income from promoting products they believe in.'  ,
        thumbnail:'https://www.creativeitinstitute.com/images/success_story/success_story1662634037.jpg',
        successVideo:'https://youtu.be/hYveLPTc3B8'
    },
]
const data =[]

app.get('/all-course',(req,res)=>{
    res.send(allcourse)
})

app.post('/all-course',(req,res)=>{
    const value =req.body
    value.id =allcourse.length+1
    allcourse.push(value)
})


const uri = "mongodb+srv://creative:afomELCd0xxlORzu@cluster0.owr28cr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);




app.listen(port,()=>{
    console.log(`Server run on ${port} port`)
})