//== Components
import AnimatedText from '../Components/AnimatedText';
import MainContentComponent from '../Components/MainContentComponent';
import SubmissionForm from '../Components/SubmissionForm';
import WebpageTemplate from "../Components/WebpageTemplate";

function NotFoundPage() {
  return (
      <WebpageTemplate 
          mainContent={
          <MainContentComponent 
              title={<AnimatedText title={'ED__D NEWSLETTER'}/>}
              topSection={ 
              <SubmissionForm
                title={"SIGN UP FORM"}
                subtitle={"If you want to recieve updates on the projects I'm working on, sign up to my newsletter"}
                succMessage={"Followed!"}
                inputLabel={"What's your favorite artist?"}
                maxLength={180}
                numRows={2}
              />
            }
              topStyle={""}
          />
      }
      />
    );  
}

export default NotFoundPage;
