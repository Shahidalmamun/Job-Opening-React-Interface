import Card from './components/Card';

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHourUSD: 65,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHourUSD: 85,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "React Native Developer",
    tag1: "Part-time",
    tag2: "Mid Level",
    payPerHourUSD: 55,
    location: "Singapore"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "7 days ago",
    post: "iOS Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHourUSD: 90,
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Architect",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHourUSD: 100,
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "9 days ago",
    post: "Data Scientist",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHourUSD: 80,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHourUSD: 60,
    location: "Berlin, Germany"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "3 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHourUSD: 120,
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Blockchain Developer",
    tag1: "Part-time",
    tag2: "Mid Level",
    payPerHourUSD: 70,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "1 day ago",
    post: "AI Research Intern",
    tag1: "Part-time",
    tag2: "Intern Level",
    payPerHourUSD: 45,
    location: "Tokyo, Japan"
  }
];

console.log(jobOpenings);

  return (
    <div className='parent'>
      {jobOpenings.map((elem, idx)=>{
        return <div key={idx}>
        <Card img={elem.brandLogo} 
        company={elem.companyName} 
        datePosted={elem.datePosted}
        post={elem.post}
        tag1={elem.tag1}
        tag2={elem.tag2}
        pay={elem.payPerHourUSD}
        location={elem.location}/>
        </div>
      })}
    </div>
  );
}
export default App;
