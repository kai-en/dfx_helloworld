import Principal "mo:base/Principal";
import Text "mo:base/Text";
import Iter "mo:base/Iter";
import Array "mo:base/Array"; // ✅ 引入 Array 模块
import Debug "mo:base/Debug";

persistent actor {

  // ===== 1. 稳定存储 =====
  var stable_names : [(Principal, Text)] = []; // stable 关键字可省略

  // ===== 2. 写入 =====
  public shared (msg) func set_name(name: Text) : async () {
      let callerText : Text = Principal.toText(msg.caller);
      Debug.print("set_name caller: " # callerText);
      var found = false;
      var new_array : [(Principal, Text)] = [];
      for ((p, t) in stable_names.vals()) {
          if (Principal.equal(p, msg.caller)) {
              new_array := Array.append(new_array, [(p, name)]);
              found := true;
          } else {
              new_array := Array.append(new_array, [(p, t)]);
          };
      };
      // 如果没有找到旧记录，追加新记录
      if (not found) {
          new_array := Array.append(new_array, [(msg.caller, name)]);
      };
      stable_names := new_array;
  };

  // ===== 3. 读取 =====
  public shared query (msg) func get_my_name() : async ?Text {
      let callerText : Text = Principal.toText(msg.caller);
      Debug.print("get_my_name caller: " # callerText);
      for ((p, t) in stable_names.vals()) {
          let callerTextP = Principal.toText(p);
          Debug.print("entry: " # callerTextP);
          if (Principal.equal(p, msg.caller)) {
              return ?t;
          };
      };
      Debug.print("Not found");
      return null;
  };
};
