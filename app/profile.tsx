import { Stack } from "expo-router";
import { ProfileSection } from "~/screens/profile-section";

export default function Profile(){
    return(<>
        
      <Stack.Screen options={{ title: 'Profile' }} />

        <ProfileSection/>
    </>
       
    )
}