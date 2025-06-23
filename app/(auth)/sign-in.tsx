import SigninForm from "@/components/forms/SigninForm";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { Link } from "expo-router";
import { View } from "react-native";

export default function SigninPage() {
  return (
    <Screen>
      <View className="justify-center h-full gap-4">
        <View className="gap-2">
          <Text position="center" size="3xl" weight="bold">
            Inscris-toi gratuitement
          </Text>
          <Text size="xl" position="center">
            Génère un programme personnalisé en quelques clics et 1 minute !
          </Text>
        </View>
        <SigninForm />
        <View className="flex-row justify-center items-center gap-1">
          <Text>Tu as déjà un compte ?</Text>
          <Link href="/log-in">
            <Text isLink={true} weight="bold">
              Connectes-toi !
            </Text>
          </Link>
        </View>
      </View>
    </Screen>
  );
}
