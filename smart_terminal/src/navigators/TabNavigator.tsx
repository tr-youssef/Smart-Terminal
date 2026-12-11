import React, { useState, useEffect } from "react";
import { createBottomTabNavigator, BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Keypad from "../views/Keypad";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import StackNavigator from "./StackNavigator";
import Payments from "../views/Payments";

type IconType = "font-awesome" | "FontAwesome5" | "entypo";
type CustomTabOptions = { headerShown: boolean; tabBarLabel: string; iconName: string; iconType: IconType };

const TabIcon: React.FC<{ name: string; type: IconType }> = ({ name, type }) => {
  const props = { color: "#737B92", size: 20 };
  if (type === "FontAwesome5") return <FontAwesome5 name={name as React.ComponentProps<typeof FontAwesome5>["name"]} {...props} />;
  if (type === "entypo") return <Entypo name={name as React.ComponentProps<typeof Entypo>["name"]} {...props} />;
  return <FontAwesome name={name as React.ComponentProps<typeof FontAwesome>["name"]} {...props} />;
};

const Tab = createBottomTabNavigator();
const getScreenOptions = (options: CustomTabOptions) => options;

const TabBarComponent: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const { iconName, iconType } = options as CustomTabOptions;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity key={route.key} style={[styles.tabButton, isFocused && styles.tabButtonFocused]} onPress={onPress}>
            <TabIcon name={iconName} type={iconType} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const TabNavigator: React.FC = (props) => {
  return (
    <Tab.Navigator tabBar={(props) => <TabBarComponent {...props} />}>
      <Tab.Screen
        name="Payments"
        component={Payments}
        options={getScreenOptions({
          headerShown: false,
          tabBarLabel: "Point-of-Sale",
          iconName: "credit-card-alt",
          iconType: "font-awesome",
        })}
      />
      <Tab.Screen
        name="Payments2"
        component={Payments}
        options={({ route }) =>
          getScreenOptions({
            headerShown: false,
            tabBarLabel: "My Transactions",
            iconName: "receipt",
            iconType: "FontAwesome5",
          })
        }
      />
      <Tab.Screen
        name="Bluethoot"
        component={Keypad}
        options={getScreenOptions({
          headerShown: false,
          tabBarLabel: "Connected",
          iconName: "bluetooth-b",
          iconType: "font-awesome",
        })}
      />
      <Tab.Screen
        name="Menu"
        component={Keypad}
        options={getScreenOptions({
          headerShown: false,
          tabBarLabel: "Menu",
          iconName: "menu",
          iconType: "entypo",
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    justifyContent: "space-around",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  tabButtonFocused: {
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: "#EEF0F4",
    borderRadius: 10,
    height: 60,
  },
  tabLabel: {
    fontSize: 12,
    color: "#737B92",
    marginTop: 5,
  },
  tabLabelFocused: {
    color: "#33CD48",
  },
});
