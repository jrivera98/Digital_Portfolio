export interface AboutInfo
{
    "id":string;
    "name":string;
    "firstName":string;
    "lastName":string;
    "greeting":string;
    "role":string;
    "yearsOfExperience":string;
    "startWorkingDate":string;
    "desiredRole":string;
    "tagline":string;
    "shortTagline":string;
    "introImgPath":string;
    "email":string;
    "aboutDescription":string;
    "aboutMeFeatures":Array<{"id":string,"title":string,"text":string,"icon":string}>;
    "metrics":Array<{"id":string,"title":string,"text":string,"icon":string}>;
    "skills":Array<{"id":string,"categoryTitle":string,"categoryIcon":string,"skills": Array<string>}>;
    "engineeringProcess":Array<{"id":string,"title":string,"text":string,"icon":string}>;
    "funFacts": Array<string>;
}  