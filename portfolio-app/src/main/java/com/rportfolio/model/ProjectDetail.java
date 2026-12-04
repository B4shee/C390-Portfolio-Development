package com.rportfolio.model;

import java.util.List;

public class ProjectDetail {
    private String key;
    private String title;
    private String tools;
    private String badge;
    private List<String> summaryParagraphs;
    private List<String> processSteps;
    private List<String> references;
    private String githubUrl;

    public ProjectDetail(String key, String title, String tools, String badge,
                         List<String> summaryParagraphs, List<String> processSteps,
                         List<String> references, String githubUrl) {
        this.key = key;
        this.title = title;
        this.tools = tools;
        this.badge = badge;
        this.summaryParagraphs = summaryParagraphs;
        this.processSteps = processSteps;
        this.references = references;
        this.githubUrl = githubUrl;
    }

    public String getKey() { return key; }
    public String getTitle() { return title; }
    public String getTools() { return tools; }
    public String getBadge() { return badge; }
    public List<String> getSummaryParagraphs() { return summaryParagraphs; }
    public List<String> getProcessSteps() { return processSteps; }
    public List<String> getReferences() { return references; }
    public String getGithubUrl() { return githubUrl; }
}