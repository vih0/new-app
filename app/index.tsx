import { Stack, Link } from 'expo-router';

import { Button } from '~/components/Button';
import { Container } from '~/components/Container';
import { ScreenContent } from '~/components/ScreenContent';
import { HomeSection } from '~/screens/home-section';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'Home' }} />
      <HomeSection/>
    </>
  );
}
