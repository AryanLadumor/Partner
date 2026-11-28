import { useState } from 'react';
import { useSelector } from 'react-redux';
import EditProfile from '../components/profile/EditProfile';
import ProfileCardPreview from '../components/profile/ProfileCardPreview';

const ProfilePage = () => {
  const userInfo = useSelector(store => store.user.userInfo);

  // Live editing state for preview
  const [liveFormData, setLiveFormData] = useState({});

  if (!userInfo) return null;

  // Merge saved user data with live form changes for preview
  const parsedPreviewUser = {
    ...userInfo,
    ...liveFormData,
    skills: liveFormData.skills
      ? (typeof liveFormData.skills === 'string'
          ? liveFormData.skills.split(",").map(s => s.trim()).filter(Boolean)
          : liveFormData.skills)
      : (typeof userInfo.skills === 'string'
          ? userInfo.skills.split(",").map(s => s.trim()).filter(Boolean)
          : userInfo.skills)
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Section Header Wrapper Context */}
      <div className="mb-6">
        <h2 className="partner-heading">
          Account Settings
        </h2>
        <p className="text-base text-base-content/75 mt-3">
          Manage your cluster identity and public profile card
        </p>
      </div>

      {/* Workspace Grid wrapper */}
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center w-full">
        
        {/* Form Column Panel */}
        <div className="w-full lg:flex-1 max-w-xl mx-auto lg:mx-0">
          <EditProfile user={userInfo} onFormChange={setLiveFormData} />
        </div>

        {/* Live Visual Preview Column Panel */}
        <div className="w-full lg:w-auto shrink-0 flex flex-col items-center lg:sticky lg:top-24">
          <span className="partner-skill inline-flex items-center mb-3">
            Live Preview Card
          </span>
          
          {/* Card Container constraints */}
          <div className="w-full max-w-[27rem] lg:w-[22rem] xl:w-[25rem] shrink-0">
            <ProfileCardPreview user={parsedPreviewUser} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
