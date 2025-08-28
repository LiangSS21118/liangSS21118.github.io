function deleteCapsule(id) {
    if (!confirm('你是否確定要刪除？')) return; // 新增確認提示
    let capsules = getCapsules();
    capsules = capsules.filter(c => c.id !== id);
    setCapsules(capsules);
    renderCapsules();
}
