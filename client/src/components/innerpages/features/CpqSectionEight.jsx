import React from "react";


const flowData = [
  {
    id: 1,
    type: "trigger",
    title: "Trigger",
    desc: ["New Task Created in ClickUp", "Integrations: Mail, Drive, Calendar"],
    children: [
      {
        id: 2,
        type: "condition",
        title: "Condition",
        desc: ["Task Priority Check", "If Priority: Urgent / High"],
        children: [
          {
            id: 3,
            type: "action",
            title: "Action 1",
            desc: ["High Priority", "Assign Task to Senior PM"],
            children: [
              {
                id: 5,
                type: "progress",
                title: "Progress Check",
                desc: ["No progress → Send reminder", "Send reminder to Slack"],
                children: [],
              },
            ],
          },
          {
            id: 4,
            type: "action",
            title: "Action 2",
            desc: ["Medium Priority", "Assign Task to Team Member"],
            children: [
              {
                id: 6,
                type: "progress",
                title: "Progress Check",
                desc: ["No progress → Send reminder", "Send reminder to Slack"],
                children: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

const FlowNode = ({ node }) => {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="flow-node-wrapper">
      <div className={`flow-node flow-${node.type}`}>
        <h4>{node.title}</h4>
        {node.desc.map((d, idx) => (
          <p key={idx}>{d}</p>
        ))}
      </div>

      {hasChildren && (
        <div className="flow-children">
          {node.children.map((child) => (
            <FlowNode key={child.id} node={child} />
          ))}
        </div>
      )}
    </div>
  );
};

const CpqSectionEight = () => {
      const defaultSectionContent = {
    titleHighlight: "Workflow",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="cpq-section-eight">
      <div className="cpq-section-eight__header">
        <h2 className="cpq-section-eight__title">
        <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
          {sectionContent.titleHighlight}
        </span>{" "}
        Flowchart
      </h2>
        <p className="cpq-section-eight__desc">
          Automate tasks with a clear, connected visual logic.
        </p>
      </div>

      <div className="cpq-tree-container">
        {flowData.map((node) => (
          <FlowNode key={node.id} node={node} />
        ))}
      </div>
    </section>
  );
};

export default CpqSectionEight;