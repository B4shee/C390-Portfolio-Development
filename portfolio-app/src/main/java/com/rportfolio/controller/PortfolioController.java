package com.rportfolio.controller;

import com.rportfolio.model.ProjectDetail;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;
import java.util.Map;

@Controller
public class PortfolioController {

    private final Map<String, ProjectDetail> projects = Map.of(
        "pizza-website", new ProjectDetail(
            "pizza-website",
            "Pizza Website",
            "React, JavaScript, CSS",
            "REACT & CSS",
            List.of("Pizza Website is a React website for Andy's Pizza Co. that presents a menu of pizzas with ingredients, prices, and availability. Visitors can search the menu, filter favourites, and use the order action when the restaurant is open."),
            List.of(
                "Menu Data: Defined pizza names, ingredients, prices, photos, and sold-out status in a reusable data array.",
                "Search and Favourites: Added live filtering by pizza name or ingredients, plus a toggle to show favourite dishes.",
                "Restaurant Status: Used opening hours to display the order action when open and a closed message otherwise."
            ),
            List.of(
                "Source Implementation: React components for the menu, pizza items, header, and order section",
                "Core Technologies: React, JavaScript, and CSS"
            ),
            null
        ),
        "blue-archive", new ProjectDetail(
            "blue-archive",
            "Blue Archive Roster App",
            "React Native, Expo, JavaScript (BA.js)",
            "REACT NATIVE & EXPO",
            List.of(
                "Blue Archive Roster App (BA.js) is a cross-platform mobile directory built with React Native and Expo that organizes 40 playable students across 10 distinct academies (Abydos, Millennium, Gehenna, Trinity, Hyakkiyako, Shanhaijing, Red Winter, Valkyrie, SRT, and Arius).",
                "The interface replaces plain text headers with the official Blue Archive emblem, includes an interactive Add Student action trigger, and groups character cards under custom color-coded academy banners for effortless scanning."
            ),
            List.of(
                "Structured Data Modeling: Created a modular datasource array in BA.js mapping each academy's title, theme bgColor, and student objects with remote portrait URIs.",
                "SectionList & Touch Feedback: Implemented React Native's SectionList paired with renderSectionHeader and TouchableOpacity rows.",
                "Responsive Card Layout: Styled row containers with flexbox alignment and resizeMode='contain' portraits alongside the branded header logo."
            ),
            List.of(
                "Source Implementation: BA.js — React Native / Expo SectionList Roster Component",
                "Core Libraries: react-native, expo-status-bar, @expo/vector-icons"
            ),
            "https://github.com/B4shee/L10_C346.git"
        ),
        "pokemon-card", new ProjectDetail(
            "pokemon-card",
            "Pokemon Card App",
            "React Native, Expo, JavaScript",
            "REACT NATIVE & EXPO",
            List.of(
                "Pokemon Card App is a React Native Expo application that presents Pokemon in grouped sections by type.",
                "The app uses color-coded Dark and Psychic headers, displays remote Pokemon card artwork, and provides touch feedback through alerts."
            ),
            List.of(
                "Sectioned Data: Organized Pokemon into Dark and Psychic groups with category colors and icons.",
                "SectionList Rendering: Displays grouped Pokemon cards with artwork using React Native components.",
                "Touch Interaction: Selecting a Pokemon or pressing the add button displays an alert."
            ),
            List.of(
                "Source Implementation: Pokemon.js — React Native / Expo Pokemon Card Component",
                "Core Libraries: react-native and @expo/vector-icons"
            ),
            null
        )
    );

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("projects", projects);
        return "index";
    }

    @PostMapping("/api/contact")
    @ResponseBody
    public Map<String, String> submitContact(
            @RequestParam String firstName,
            @RequestParam String lastName,
            @RequestParam String email,
            @RequestParam String message) {
        return Map.of(
            "status", "success",
            "reply", "Thank you, " + firstName + "! Your enquiry has been received and a confirmation was noted for " + email + "."
        );
    }
}