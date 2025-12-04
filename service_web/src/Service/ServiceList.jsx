import Card from "../Card/Card";
import serviceStyle from "./ServiceList.module.css";
function ServiceList() {
  return (
    <>
        <h2>Our Latest Services</h2>
        <div className={serviceStyle.services}>
            <Card title='Web Development' description='outlines a curriculum that teaches individuals to build and maintain websites and web applications. These courses cover both front-end (what users see and interact with) and back-end (server-side logic and databases) development, using foundational languages like HTML, CSS, and JavaScript'/>
            <Card title='App Development' description='focuses on creating software applications for mobile devices such as smartphones and tablets. The curriculum typically includes learning programming languages like Java, Kotlin (for Android), Swift (for iOS), and frameworks like React Native or Flutter to build cross-platform apps.'/>
            <Card title='Data Science' description='is an interdisciplinary field that uses scientific methods, processes, algorithms, and systems to extract knowledge and insights from structured and unstructured data. The curriculum typically includes statistics, machine learning, data visualization, and programming languages like Python or R.'/>
            <Card title='Digital Marketing' description='focuses on promoting products or services using digital channels such as search engines, social media, email, and websites. The curriculum covers topics like SEO (Search Engine Optimization), SEM (Search Engine Marketing), content marketing, social media strategies, and analytics.'/>  
            <Card title='Graphic Designing' description='involves creating visual content to communicate messages. The curriculum typically includes principles of design, typography, color theory, and proficiency in design software like Adobe Photoshop, Illustrator, and InDesign to create logos, brochures, advertisements, and other visual materials.'/>
            <Card title='Cyber Security' description='focuses on protecting computer systems, networks, and data from cyber threats and attacks. The curriculum typically includes topics like network security, cryptography, ethical hacking, risk management, and incident response to safeguard digital assets.'/>
            <Card title='Cloud Computing' description='involves delivering computing services such as servers, storage, databases, networking, software, and analytics over the internet (the cloud). The curriculum typically includes learning about cloud service models (IaaS, PaaS, SaaS), cloud providers (AWS, Azure, Google Cloud), and cloud architecture and deployment.'/>
            <Card title='AI and Machine Learning' description='focuses on creating intelligent systems that can learn from data and make decisions. The curriculum typically includes topics like neural networks, deep learning, natural language processing, and programming languages like Python, along with frameworks such as TensorFlow and PyTorch.'/>
        </div>
    </>
  );
}

export default ServiceList;