import React, { useState, useEffect } from 'react';
import { View, Text, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './index.scss';

const EditableTree = ({ data = [], onSave, isEditMode }) => {
  const [treeData, setTreeData] = useState([]);
  const [selectedId, setSelectedId] = useState(''); // 当前选中的末端ID
  const [selectedPath, setSelectedPath] = useState([]); // 选中的完整对象路径 [{id, title}]
  const [expandedKeys, setExpandedKeys] = useState(new Set()); // 记录展开状态

  useEffect(() => {
    const initData = [
          {
            id: '0',
            title: '全部',
            parentId: null,
            path: '0',
            sortOrder: 0,
            children: [
              {
                id: '1',
                title: '数码',
                parentId: '0',
                path: '0/1',
                sortOrder: 0,
                children: []
              },
              {
                id: '2',
                title: '护肤品',
                parentId: '0',
                path: '0/2',
                sortOrder: 1,
                children: []
              },
              {
                id: '3',
                title: '日用品',
                parentId: '0',
                path: '0/3',
                sortOrder: 1,
                children: []
              },
              {
                id: '4',
                title: '衣柜',
                parentId: '0',
                path: '0/4',
                sortOrder: 1,
                children: []
              },
              {
                id: '5',
                title: '鞋子',
                parentId: '0',
                path: '0/5',
                sortOrder: 1,
                children: []
              },
              {
                id: '6',
                title: '厨具',
                parentId: '0',
                path: '0/6',
                sortOrder: 1,
                children: []
              },
            ]
          },
          
        ];
      if( data.length == 0){
        setTreeData(initData);
      }else{
        setTreeData(data);
      }
  }, [data]);

  // --- 树操作逻辑 ---
  const updateTree = (list, id, callback) => list.map(node => {
    if (node.id === id) return callback(node);
    if (node.children) return { ...node, children: updateTree(node.children, id, callback) };
    return node;
  });

  const deleteFromTree = (list, id) => list
    .filter(node => node.id !== id)
    .map(node => ({ ...node, children: node.children ? deleteFromTree(node.children, id) : [] }));

  const toggleExpand = (id) => {
    const newKeys = new Set(expandedKeys);
    if (newKeys.has(id)) newKeys.delete(id);
    else newKeys.add(id);
    setExpandedKeys(newKeys);
  };

  // 选中节点：记录包含 ID 和名称的完整路径
  const handleSelect = (node, pathObjects) => {
    if (isEditMode) return; 
    setSelectedId(node.id);
    setSelectedPath(pathObjects); // 这里存的是 [{id, title}, ...]
    onSave(pathObjects);

  };

  // --- 外部调用方法 ---
  const handleSaveAll = () => {
    // 递归清理掉编辑状态属性
    const clean = (list) => list.map(({ isEditing, ...n }) => ({
      ...n, 
      children: n.children ? clean(n.children) : []
    }));
    
    const finalTree = clean(treeData);
    
    // 回传两个参数：1. 完整的树结构，2. 当前选中的路径（含ID和名称）
    if (onSave) {
      onSave(finalTree);
    }
  };

  // --- 节点子组件 ---
  const TreeNode = ({ node, level = 0, parentPathObjects = [] }) => {
    // 构建当前节点的路径对象数组
    const currentPathObjects = [...parentPathObjects, { ...node}];
    
    const isExpanded = expandedKeys.has(node.id);
    const isSelected = selectedId === node.id;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <View className="tree-node-container">
        <View className={`tree-node-content ${isSelected ? 'is-selected' : ''}`}>
          {/* 展开/收起箭头 */}
          {!isEditMode && (
            <View 
              className={`arrow ${hasChildren ? 'visible' : ''} ${isExpanded ? 'expanded' : ''}`}
              onClick={() => toggleExpand(node.id)}
            >
              ▶
            </View>
          )}

          {/* 内容点击区 */}
          <View 
            className="tree-main" 
            onClick={() => handleSelect(node, currentPathObjects)}
          >
            {isEditMode && node.isEditing ? (
              <Input
                className="tree-input"
                value={node.title}
                focus
                onBlur={(e) => setTreeData(prev => updateTree(prev, node.id, n => ({ ...n, title: e.detail.value, isEditing: false })))}
              />
            ) : (
              <Text 
                className="tree-text" 
                onClick={() => isEditMode && setTreeData(prev => updateTree(prev, node.id, n => ({ ...n, isEditing: true })))}
              >
                {node.title}
              </Text>
            )}
          </View>

          {/* 编辑模式操作按钮 */}
          {isEditMode && (
            <View className="tree-ops">
              <Text className="op-btn add" onClick={() => addChild(node.id)}>+</Text>
              <Text className="op-btn del" onClick={() => removeNode(node.id)}>−</Text>
            </View>
          )}
        </View>

        {/* 递归子节点 */}
        {(isExpanded || isEditMode) && hasChildren && (
          <View className="tree-children">
            {node.children.map(child => (
              <TreeNode 
                key={child.id} 
                node={child} 
                level={level + 1} 
                parentPathObjects={currentPathObjects} 
              />
            ))}
          </View>
        )}
      </View>
    );
  };

  const addChild = (parentId) => {
    const newNode = { id: `item_${Date.now()}`, title: '新项', isEditing: true, children: [] };
    setTreeData(prev => updateTree(prev, parentId, n => ({ ...n, children: [...(n.children || []), newNode] })));
    setExpandedKeys(prev => new Set(prev).add(parentId));
  };

  const removeNode = (id) => {
    Taro.showModal({ 
        title: '提示', 
        content: '确定删除该分类及其子项？', 
        success: res => res.confirm && setTreeData(prev => deleteFromTree(prev, id)) 
    });
  };

  return (
    <View className="tree-container">
      
      <View className="tree-content">
        {treeData.map(root => (
          <TreeNode key={root.id} node={root} />
        ))}
      </View>

      { isEditMode && <View className="tree-footer">
        <Button className="save-btn" onClick={handleSaveAll}>
          确认并保存
        </Button>
      </View>}
    </View>
  );
};

export default EditableTree;