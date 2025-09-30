import { Stack } from "expo-router";
import {ModalSection} from "~/screens/modal";

export default function Modal() {
    return(
        <>
      <Stack.Screen options={{ title: 'New Task',headerStyle:{backgroundColor:"red"} }} />

        <ModalSection/>
        </>
    )
}