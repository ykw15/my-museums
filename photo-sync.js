(function(){
const REPO='ykw15/my-museums',BRANCH='main',TKEY='my_museums_gh_token';
const apiBase=['https:','','api.github.com','repos',REPO,'contents','images',''].join('/');
window.MY_MUSEUMS_SYNC={REPO,BRANCH,TKEY,apiBase};
})();
