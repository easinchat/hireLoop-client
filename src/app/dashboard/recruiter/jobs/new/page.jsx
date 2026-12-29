import { getUserSession } from "@/lib/core/session";
import PostJobForm from "./PostJobForm";
import { getRecruiterCompany } from "@/lib/api/companies";

const PostJobPage = async () => {
  const user = await getUserSession();
  console.log(user);
  const company = await getRecruiterCompany(user?.id);
  console.log(company);
  return (
    <>
      <div>
        <PostJobForm company={company}></PostJobForm>
      </div>
    </>
  );
};

export default PostJobPage;
