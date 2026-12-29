// import React from "react";
// import PostJobForm from "./PostJobForm";
// import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

// const PostJobPage = async () => {
//   const company = await getLoggedInRecruiterCompany();
//   console.log(company);

//   return (
//     <div>
//       <PostJobForm company={company}></PostJobForm>
//     </div>
//   );
// };

// export default PostJobPage;

import React from "react";
import { redirect } from "next/navigation";
import PostJobForm from "./PostJobForm";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

const PostJobPage = async () => {
  const company = await getLoggedInRecruiterCompany();

  if (!company) {
    redirect("/dashboard/recruiter/company");
  }

  return <PostJobForm company={company} />;
};

export default PostJobPage;
